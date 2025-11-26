import express from "express";
import { createEmbedding } from "../utils/embeddings.js";
import { searchEmbeddings } from "../utils/vectorSearch.js";
import { classifyIntent, generateAnswerWithContext } from "../chains/promptChain.js";
import { uploadEmbedding } from "./upload.js";
import { pool } from "../utils/db.js";
const router = express.Router();
router.post("/", async (req, res) => {
    try {
        const { message, user_id } = req.body;
        if (!message)
            return res.status(400).json({ error: "Message is required" });
        // 1. Create embedding for the incoming message (to use for search)
        const queryEmbedding = await createEmbedding(message);
        // 2. Search for similar memories (RAG)
        let memories = [];
        try {
            const { data: results, error } = await searchEmbeddings(queryEmbedding, 5);
            // results should be array of rows with content field
            memories = (results ?? []).map((r) => r.content).filter(Boolean);
        }
        catch (err) {
            console.warn("Vector search failed:", err);
        }
        const memoriesText = memories.length ? memories.join("\n---\n") : "No relevant context found.";
        // 3. Optional: classify the user intent to shape pipeline
        const intent = await classifyIntent(message);
        // 4. Run prompt chaining and generate final answer (uses RAG context)
        const { outline, answer } = await generateAnswerWithContext(message, memoriesText, intent);
        // 5. Store the user's message embedding as new memory (long-term)
        try {
            await uploadEmbedding({ text: message, userId: user_id || "default-user" });
        }
        catch (err) {
            console.warn("Failed to store embedding:", err);
        }
        await pool.query(`INSERT INTO user_interactions (user_id, message, response, intent)
      VALUES ($1, $2, $3, $4)`, [user_id, message, answer, intent]);
        // 6. Return structured response
        res.json({
            intent,
            outline,
            answer,
            memoriesFound: memories.length
        });
    }
    catch (error) {
        console.error("Chat error:", error);
        res.status(500).json({ error: error.message || String(error) });
    }
});
export default router;
