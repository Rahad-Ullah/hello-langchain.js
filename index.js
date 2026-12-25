import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatGoogle } from "@langchain/google";

//? Initialize the model
const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  temperature: 0,
});

//? Send a message
// const response = await model.invoke([
//   { role: "system", content: "You are a helpful coding assistant" },
//   {
//     role: "human",
//     content: "Explain closures in JavaScript in two sentences.",
//   },
// ]);

//? Stream a response
// const stream = await model.stream([
//   { role: "system", content: "You are a helpful coding assistant" },
//   {
//     role: "human",
//     content: "Explain closures in JavaScript in two sentences.",
//   },
// ]);

// for await (const chunk of stream) {
//   process.stdout.write(chunk.content);
// }

//? Prompt template
const promptTemplate = ChatPromptTemplate.fromMessages([
  {
    role: "system",
    content: "Translate the following from English to {language}",
  },
  {
    role: "human",
    content: "{input}",
  },
]);

const promptValue = await promptTemplate.invoke({
  language: "Japanese",
  input: "I love programming.",
});

const response = await model.invoke(promptValue);

console.log(response.text);
