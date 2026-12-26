import { ChatGoogle } from "@langchain/google";

// Initialize the model
export const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  temperature: 0,
});
