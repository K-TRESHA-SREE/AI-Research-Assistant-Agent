import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function sendMessage(query) {
  const { data } = await axios.post(`${API_URL}/chat`, { query }, {
    headers: { "Content-Type": "application/json" },
    timeout: 120000
  });

  // Your backend may return response as a string or as LangChain text blocks.
  const result = data?.response ?? data?.aiMsg?.content ?? data?.message ?? data;
  if (typeof result === "string") return result;

  if (Array.isArray(result)) {
    return result
      .map((item) => {
        if (typeof item === "string") return item;
        if (item?.type === "text" && typeof item.text === "string") return item.text;
        return "";
      })
      .filter(Boolean)
      .join("\n\n");
  }

  return JSON.stringify(result, null, 2);
}

export async function checkBackend() {
  const { data } = await axios.get(`${API_URL}/health`, { timeout: 8000 });
  return data;
}