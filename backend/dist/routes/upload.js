import express from "express";
import { chunkText } from "../utils//chunker.js";
import OpenAI from "openai";
import { createEmbedding, storeEmbedding } from "../utils/embeddings.js";
const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
export async function uploadEmbedding({ text = "", userId = "default-user" }) {
    // 1. Chunk
    const chunks = chunkText(text);
    // 2. Embed each chunk
    for (const chunk of chunks) {
        const embedding = await createEmbedding(chunk);
        // 3. Store in vector DB
        await storeEmbedding({ userId, content: chunk, embedding });
    }
    return { success: true, chunksStored: chunks.length };
}
router.post("/", async (req, res) => {
    try {
        const { text, userId = "default-user" } = req.body;
        if (!text)
            return res.status(400).json({ error: "Missing text" });
        const { success, chunksStored } = await uploadEmbedding({ text, userId });
        res.json({ success, chunksStored });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Upload failed" });
    }
});
export default router;
