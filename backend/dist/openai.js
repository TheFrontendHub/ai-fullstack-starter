import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();
console.log("OpenAI API Key:", process.env.OPENAI_API_KEY); // Debugging line
export const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});
