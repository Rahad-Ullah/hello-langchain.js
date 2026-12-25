import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatGoogle } from "@langchain/google";
import z from "zod";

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
// const promptTemplate = ChatPromptTemplate.fromMessages([
//   {
//     role: "system",
//     content: "Translate the following from English to {language}",
//   },
//   {
//     role: "human",
//     content: "{input}",
//   },
// ]);

// const promptValue = await promptTemplate.invoke({
//   language: "Japanese",
//   input: "I love programming.",
// });

// const response = await model.invoke(promptValue);

//? Structured output
const promptTemplate = ChatPromptTemplate.fromMessages([
  {
    role: "system",
    content:
      "Return only structured recipe data in minimal short version. Do not include commentary.",
  },
  {
    role: "human",
    content: "Give me a {dish} recipe.",
  },
]);

const schema = z.object({
  recipe: z.object({
    title: z.string(),
    prep_time_minutes: z.number().optional(),
    cook_time_minutes: z.number().optional(),
    servings: z.number().optional(),
    ingredients: z.array(z.string()),
    instructions: z.array(z.string()).optional(),
  }),
});

const chain = promptTemplate.pipe(model.withStructuredOutput(schema));

const response = await chain.invoke({
  dish: "Noddles",
});

console.log(response);
