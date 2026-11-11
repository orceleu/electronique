import OpenAI from "openai";

// DeepSeek est compatible avec le SDK OpenAI : on change seulement baseURL + clé.
export const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com",
});

// Modèle vision. Configurable car DeepSeek a renommé/fusionné ses modèles récemment :
// vérifie l'ID actif sur https://api-docs.deepseek.com (ex: "deepseek-flash").
export const VISION_MODEL =
  process.env.DEEPSEEK_VISION_MODEL ?? "deepseek-v4-flash-vision-exp";

// Hôtes autorisés pour les images de schémas (évite que n'importe qui
// utilise ta clé DeepSeek avec des URLs arbitraires).
// Ajoute le tien via SCHEMATIC_IMAGE_HOSTS="firebasestorage.googleapis.com,cdn.tonsite.com"
const ALLOWED_HOSTS = (
  process.env.SCHEMATIC_IMAGE_HOSTS ??
  "firebasestorage.googleapis.com,storage.googleapis.com"
)
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

export function isAllowedImageUrl(url: unknown): url is string {
  if (typeof url !== "string") return false;
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      ALLOWED_HOSTS.some(
        (h) => u.hostname === h || u.hostname.endsWith("." + h),
      )
    );
  } catch {
    return false;
  }
}

// Paramètre optionnel : désactive le mode "thinking" (plus rapide pour lire une image).
// Active-le avec DEEPSEEK_THINKING=off. Si l'API refuse ce champ, retire la variable.
export function extraBody(): Record<string, unknown> {
  return process.env.DEEPSEEK_THINKING === "off"
    ? { thinking: { type: "disabled" } }
    : {};
}

export type Level = "beginner" | "pro";
