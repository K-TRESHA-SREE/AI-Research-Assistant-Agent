import { tool } from "@langchain/core/tools";
import z from "zod";
import ateve from "../config/ateve.js";

const webSearchTool = tool(
    async ({ query }) => {

        // we get our answer as an array of objects, each object contains title, link and snippet
        const response = await ateve.search({
            "query": query,
            "maxResults": 10,
            "safeSearch": true
        });

        //  we return response by ateve to response variable
        return response
    },

    {
        name: "web_search",
        description: "search the internet for latest information and research ",

        // query type sent by llm 
        schema: z.object(
            {
                query: z.string().describe("web search query")
            }
        )
    }
)

export default webSearchTool