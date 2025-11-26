import express from "express";
import { pool } from "../utils/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { user_id } = req.query;

  const result = await pool.query(
    `SELECT response FROM recommendations WHERE user_id = $1 ORDER BY created_at DESC LIMIT 10`,
    [user_id]
  );

  const recs = result.rows.map((r) => r.response);
  res.json({ recommendations: recs });
});

export default router;