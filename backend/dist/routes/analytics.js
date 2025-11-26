// backend/src/routes/analytics.ts
import express from "express";
import { pool } from "../utils/db.js"; // your Postgres/Supabase connection
const router = express.Router();
// Store interaction
router.post("/log", async (req, res) => {
    const { user_id, message, response, intent } = req.body;
    if (!user_id || !message)
        return res.status(400).json({ error: "Missing data" });
    try {
        await pool.query(`INSERT INTO user_interactions (user_id, message, response, intent, created_at)
       VALUES ($1,$2,$3,$4,NOW())`, [user_id, message, response ?? "", intent ?? ""]);
        res.json({ success: true });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to log interaction" });
    }
});
// Retrieve analytics
router.get("/summary/:user_id", async (req, res) => {
    const { user_id } = req.params;
    try {
        const result = await pool.query(`SELECT intent, COUNT(*) as count FROM user_interactions WHERE user_id = $1 GROUP BY intent`, [user_id]);
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch analytics" });
    }
});
router.get("/", async (req, res) => {
    const { user_id } = req.query;
    const result = await pool.query(`SELECT 
       COUNT(*) AS totalMessages,
       MAX(created_at) AS lastActivity,
       mode() WITHIN GROUP (ORDER BY intent) AS commonIntent
     FROM user_interactions
     WHERE user_id = $1`, [user_id]);
    res.json(result.rows[0]);
});
export default router;
