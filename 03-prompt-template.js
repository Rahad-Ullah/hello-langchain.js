import { ChatPromptTemplate } from "@langchain/core/prompts";
import { model } from "./model.js";

// Prompt template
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
