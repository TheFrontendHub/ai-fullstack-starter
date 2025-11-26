// backend/src/utils/db.js
import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER,       // e.g., postgres
  host: process.env.DB_HOST,       // e.g., localhost
  database: process.env.DB_NAME,   // e.g., learnmate
  password: process.env.DB_PASS,   // your password
  port: Number(process.env.DB_PORT) || 5432,
});

export { pool };