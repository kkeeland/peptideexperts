// NOTE: Gemini dependency removed/commented out for local-only development.
// The original implementation used @google/genai. To avoid requiring that
// package during local runs, we provide lightweight stubs that preserve the
// original exported function signatures. If you want full Gemini behavior,
// re-install @google/genai and revert these stubs.

import { GeneratedContent } from "../types";

// Use a browser-safe way to read an env-like API key; avoid using `process` which
// may not be defined in the browser build.
let apiKey = '';
try {
  // Prefer a global injected value if available (e.g., from Vite define),
  // otherwise fall back to empty string.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const maybeEnv: any = (globalThis as any)?.process?.env || (globalThis as any)?.ENV;
  apiKey = maybeEnv?.API_KEY || '';
} catch (e) {
  apiKey = '';
}

export const setGeminiApiKey = (key: string) => {
  apiKey = key;
  try {
    // Persist for convenience in this demo
    localStorage.setItem('gemini_api_key', key);
  } catch (e) {
    // localStorage may be unavailable in some environments; ignore.
  }
};

// Try to load from storage on init
try {
  const storedKey = localStorage.getItem('gemini_api_key');
  if (storedKey) apiKey = storedKey;
} catch (e) {
  // ignore
}

export const getGeminiApiKey = () => apiKey;

export const generateArticle = async (topic: string, keyword: string): Promise<GeneratedContent> => {
  // Provide a deterministic stub response so the app can run without Gemini.
  // This mimics the GeneratedContent shape from ../types.
  return {
    title: `Stub: ${topic}`,
    excerpt: `This is a generated excerpt for ${topic} focusing on ${keyword}.`,
    content: `<h2>${topic}</h2><p>Generated stub content about ${topic}. Use keyword: ${keyword}.</p>`,
    seoScore: 50,
    tags: [keyword]
  } as GeneratedContent;
};

export const generateResearchResponse = async (
  query: string,
  context: string
): Promise<string> => {
  if (!apiKey) {
    return "Gemini disabled: please configure the API key in Admin to enable AI responses.";
  }

  // Simple stub that echoes the query and a short placeholder answer.
  return `Stub answer for query: ${query}\n\nContext (truncated): ${context.substring(0, 300)}`;
};