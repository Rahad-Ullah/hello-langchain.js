import { createStuffDocumentsChain } from "@langchain/classic/chains/combine_documents";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { model } from "./00-model.js";
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import { RecursiveCharacterTextSplitter } from "@langchain/classic/text_splitter";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";

// create prompt
const prompt = ChatPromptTemplate.fromMessages([
  {
    role: "system",
    content: "Answer the user's question from the following context: {context}",
  },
  { role: "human", content: "Question: {input}" },
]);

// create the chain to combine documents
const chain = await createStuffDocumentsChain({
  llm: model,
  prompt,
});

// use cheerio to scrape content from webpage and create documents
const loader = new CheerioWebBaseLoader("https://google.github.io/adk-docs");
const docs = await loader.load();

// text splitter
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 150,
});

// split into smaller chunks
const splitDocs = await splitter.splitDocuments(docs);

// embeddings
const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001",
});

// vector store (in-memory)
const vectorStore = await MemoryVectorStore.fromDocuments(
  splitDocs,
  embeddings,
);

// create retriever
const retriever = vectorStore.asRetriever({ k: 2 });

const query = "What is ADK?";

// retrieve relevant docs
const retrievedDocs = await retriever.invoke(query);

// pass retrieved docs into the chain
const response = await chain.invoke({
  input: query,
  context: retrievedDocs,
});

console.log(response);
