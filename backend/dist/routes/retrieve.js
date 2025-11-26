import express from "express";
import OpenAI from "openai";
import { buildRAGPrompt } from "../utils/prompt.js";
import { createEmbedding } from "../utils/embeddings.js";
import { searchEmbeddings } from "../utils/vectorSearch.js";
const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
router.post("/", async (req, res) => {
    try {
        const { query, userId = "default-user" } = req.body;
        if (!query)
            return res.status(400).json({ error: "Missing query" });
        // 1. Embed query
        const queryEmbedding = await createEmbedding(query);
        // 2. Search using RPC
        const { data: matches, error } = await searchEmbeddings(queryEmbedding, 5);
        if (error)
            throw error;
        // 3. Build context
        const context = matches?.map((m) => m.content).join("\n\n---\n\n") || "";
        // 4. Prompt chaining
        const prompt = buildRAGPrompt(context, query);
        // 5. Get AI answer
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "system", content: prompt }],
        });
        const answer = completion.choices[0].message.content;
        res.json({ answer, contextUsed: matches });
    }
    catch (err) {
        console.error("RETRIEVE ERROR:", err);
        res.status(500).json({ error: err.message, details: err });
    }
});
export default router;
