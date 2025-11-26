export function buildRAGPrompt(context, question) {
    return `
You are a helpful AI assistant.

Use ONLY the following context to answer the question.
If the answer is not in the context, respond with: "I don't know."

Context:
${context}

Question:
${question}

Answer:
`;
}
