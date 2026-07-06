import { createAgent } from "langchain";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { getMenuTool } from "./tools/getMenuTool.js";
import { config } from "dotenv";
import { updateMenuTool } from "./tools/updateMenuTool.js";

config();

const model = new ChatGoogleGenerativeAI ({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLE_API_KEY,
});

export const agent = createAgent({
    model,
    tools: [getMenuTool, updateMenuTool],
});