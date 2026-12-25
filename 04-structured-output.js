import { ChatPromptTemplate } from "@langchain/core/prompts";
import { model } from "./00-model.js";
import z from "zod";

// Structured output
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
