import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import chatRoutes from "./routes/chat.js";
import retrieveRoute from "./routes/retrieve.js";
import uploadRoute from "./routes/upload.js";
import analyticsRoutes from "./routes/analytics.js";
import recRoutes from "./routes/recommendations.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));



app.use("/api/upload", uploadRoute); // create chunks, embed using openai createEmbedding, store in supabase
app.use("/api/retrieve", retrieveRoute);
app.use("/api/chat", chatRoutes);

app.use("/api/analytics", analyticsRoutes);
app.use("/api/recommendations", recRoutes);


app.get("/", (req, res) => {
  res.json({ message: "Express API is running!" });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});