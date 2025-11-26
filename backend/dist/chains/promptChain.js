// chains/promptChain.ts
import { openai } from "../openai.js";
import { buildRagSystemPrompt, buildFinalPrompt } from "../promptTemplates.js";
export async function classifyIntent(userMessage) {
    // small fast model for classification
    const resp = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: "You classify user intent into categories: question, summarize, plan, code, debug, other." },
            { role: "user", content: `Classify this message in one word (question|summarize|plan|code|debug|other): "${userMessage}"` }
        ],
        max_tokens: 30,
    });
    const label = resp.choices?.[0]?.message?.content?.trim() ?? "other";
    return label;
}
export async function generateAnswerWithContext(userMessage, memoriesText, intent = "other") {
    // 1) Build a system prompt with RAG context
    const systemPrompt = buildRagSystemPrompt(memoriesText);
    const finalPrompt = buildFinalPrompt(userMessage, memoriesText);
    // 2) We can do a two-step flow:
    //   a) Ask the model for an outline/structured plan (cheap)
    //   b) Ask again to expand using outline (more costly)
    const outlineResp = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Provide a short structured outline to answer: ${userMessage}` }
        ],
        max_tokens: 200,
    });
    const outline = outlineResp.choices?.[0]?.message?.content ?? "";
    const finalResp = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Intent: ${intent}\nUse this outline:\n${outline}\nAnswer fully and follow the system prompt instructions.` }
        ],
        max_tokens: 800,
    });
    const answer = finalResp.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate an answer.";
    return { outline, answer };
}
