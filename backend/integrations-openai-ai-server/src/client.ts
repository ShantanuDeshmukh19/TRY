import OpenAI from "openai";

const baseURL = process.env.GROQ_BASE_URL || process.env.AI_INTEGRATIONS_OPENAI_BASE_URL || "https://api.groq.com/openai/v1";
const apiKey = process.env.GROQ_API_KEY || process.env.AI_INTEGRATIONS_OPENAI_API_KEY;

if (!apiKey) {
  throw new Error(
    "GROQ_API_KEY must be set (or AI_INTEGRATIONS_OPENAI_API_KEY for backward compatibility).",
  );
}

export const groq = new OpenAI({
  apiKey,
  baseURL,
});

// Backward-compatible alias for existing imports.
export const openai = groq;
