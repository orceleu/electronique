import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing");
}

export const gemini = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
export const gemini_suggestion = new GoogleGenAI({
  apiKey: "AQ.Ab8RN6LmNUQQUmWU8mdpI8PdSeAkRWQRdRhFjTby7ZyJdFmBjQ",
});
export const GEMINI_MODEL = "gemini-3.5-flash-lite";
