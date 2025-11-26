// routes/ingest.ts
import express from "express";
import { chunkText } from "../utils/chunker.js";
import { createEmbedding } from "../utils/embeddings.js";
import { uploadEmbedding } from "./upload.js";
// import pdfParse from "pdf-parse";
const router = express.Router();
router.post("/text", async (req, res) => {
    try {
        const { id, text, user_id } = req.body;
        if (!text)
            return res.status(400).json({ error: "text required" });
        const chunks = chunkText(text, 800);
        const results = [];
        for (const [i, chunk] of chunks.entries()) {
            const embedding = await createEmbedding(chunk);
            await uploadEmbedding({ text: chunk, userId: user_id || "default-user" });
            //   await storeEmbedding({ user_id, source: id ?? "uploaded_text", content: chunk, embedding });
            results.push({ chunkIndex: i });
        }
        res.json({ ok: true, ingested: results.length });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});
// if you accept file uploads (multipart/form-data), implement using multer -> parse PDF -> extract text -> chunk
export default router;
