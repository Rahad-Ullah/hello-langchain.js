import { model } from "./00-model.js";

// Stream a response
const stream = await model.stream([
  { role: "system", content: "You are a helpful coding assistant" },
  {
    role: "human",
    content: "Explain closures in JavaScript with an example.",
  },
]);

for await (const chunk of stream) {
  process.stdout.write(chunk.content);
}
