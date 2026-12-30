import { tool } from "@langchain/core/tools";
import z from "zod";
import ateve from "../config/ateve.js";

const fetchTool = tool(
    async ({ url }) => {

        // we get our answer as an array of objects, each object contains title, link and snippet
        const response = await ateve.fetch({
            url
        });

        //  we return response by ateve to response variable
        console.log(response)
        return response
    },

    {
        name: "fetch_url",
        description: "fetch and extract content from specific URL to retrive detailed information from web pages , articles , and documentaion",

        // query type sent by llm 
        schema: z.object(
            {
                url: z.string().describe("fetch url")
            }
        )
    }
)

export default fetchTool