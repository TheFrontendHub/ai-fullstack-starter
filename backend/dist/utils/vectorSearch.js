// utils/vectorSearch.ts
import supabase from "../supabase.js";
export async function searchEmbeddings(queryEmbedding, topK = 5) {
    // Using raw SQL: cosine distance order by embedding <=> query
    // Supabase may support match via 'vector' extensions or via rpc
    // Example using select with order:
    const { data, error } = await supabase
        .rpc("match_embeddings", {
        query_embedding: queryEmbedding,
        match_count: topK,
        match_threshold: 0.1,
    })
        .limit(topK);
    return { data, error };
}
