// promptTemplates.ts

export function buildRagSystemPrompt(memoriesText: string) {
  return `You are LearnMate — a friendly, concise tutor. Use the following user-specific memories and context to answer the user's question accurately.

User memories:
${memoriesText}

If the memories are not relevant, ignore them. Be concise and provide step-by-step explanations when appropriate.`;
}

export function buildFinalPrompt(userMessage: string, context: string) {
  return `User question:
${userMessage}

Context / retrieved information:
${context}

Answer the user's question concisely, then provide:
1) a short summary (1-2 lines)
2) 2 suggested follow-up questions the user can ask next (bullet list)
Be explicit and helpful.`;
}