import { model } from "./00-model.js";

// Send a message
const response = await model.invoke([
  { role: "system", content: "You are a helpful coding assistant" },
  {
    role: "human",
    content: "Explain closures in JavaScript in two sentences.",
  },
]);

console.log(response);
