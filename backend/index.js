import express from "express"
import dotenv from "dotenv"
import llm from "./config/llm.js"
import graph from "./graph.js"
import cors from "cors"
import { HumanMessage, SystemMessage } from "@langchain/core/messages"
dotenv.config()

const app = express()

// // Allow the Vite development server to call this API from another localhost port.
// app.use((req, res, next) => {
//     const origin = req.headers.origin
//     if (origin && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
//         res.setHeader("Access-Control-Allow-Origin", origin)
//         res.setHeader("Vary", "Origin")
//         res.setHeader("Access-Control-Allow-Headers", "Content-Type")
//         res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
//     }
//     if (req.method === "OPTIONS") return res.sendStatus(204)
//     next()
// })

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

const port = process.env.PORT || 5000



app.get("/health", (req, res) => {
    return res.json({ "message": "healthy" })
})

// app.post("/chat", async (req, res) => {
//     const { query } = req.body

//     try {
//         if (typeof query !== "string" || !query.trim()) return res.status(400).json({ message: "query must be a non-empty string" })

//         // with llm directly
//         const aiMsg = await llm.invoke([
//             new SystemMessage("You are a helpful assistant."),
//             new HumanMessage(query),
//         ])

//         return res.json({ aiMsg })

//     } catch (error) {
//         console.error("/chat failed:", error)

//         return res.status(500).json({ message: "Assistant request failed. Check the backend API key and server log." })
//     }

// })


app.post("/chat", async (req, res) => {
    const { query } = req.body
    try {
        if (typeof query !== "string" || !query.trim()) return res.status(400).json({ message: "query must be a non-empty string" })

        // with graph
        // first create graph
        const aiMsg = await graph.invoke(
        {
            messages: [
                {
                    role: "user",
                    content: query
                }]
        })

// as response: in the last message of aiMsg, get the content and return it{}
// reply to our question
        return res.json({ response: aiMsg.messages[aiMsg.messages.length - 1].content })


    } catch (error) {
        console.error("/chat2 failed:", error)
        return res.status(500).json({ message: "Research request failed. Check the backend API keys and server log." })
    }
    })






app.listen(port, () => {
    console.log(`server running at port ${port}`)
})
