// utils/embeddings.ts
import { openai } from "../openai.js";
import supabase from "../supabase.js";
export async function createEmbedding(text) {
    // use the embedding model you want
    const resp = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: text
    });
    const embedding = resp.data[0].embedding;
    return embedding;
}
export async function storeEmbedding(params) {
    const { userId = null, source = "user-upload", content, embedding } = params;
    const { data, error } = await supabase.from("documents").insert({
        user_id: userId,
        content: content,
        metadata: { source },
        embedding,
    })
        .select();
    if (error)
        throw error;
    return data;
}
