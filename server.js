import express from "express";
import { config } from "dotenv";
import { agent } from "./agent.js";
import mongoose from "mongoose";

config();

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGODB_URL,{
    dbName: "menu",
}).then(()=>console.log("MongoDb connected...!")).catch((err)=>console.log(err))

app.get("/", (req, res) => {
    res.send("Restaurant AI Agent is running...");
});

app.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const response = await agent.invoke({
            messages: [
                {
                    role: "user",
                    content: message,
                },
            ],
        });

        console.log("========== Agent Response ==========");
        console.log(JSON.stringify(response, null, 2));
        console.log("===================================");

        const finalMessage = response.messages[response.messages.length - 1];
        res.json({
            reply: finalMessage.content,
    })

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message,
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});