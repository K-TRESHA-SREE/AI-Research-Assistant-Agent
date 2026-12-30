import { StateGraph, MessagesAnnotation } from "@langchain/langgraph";
import llm from "./config/llm.js"
import { ToolNode } from "@langchain/langgraph/prebuilt";
import webSearchTool from "./tools/WebSearch.js";
import fetchTool from "./tools/fetchTools.js";



const tools=[webSearchTool,fetchTool]
// adding llm with tools
const llmWithTools=llm.bindTools(tools)


const toolNode= new ToolNode(tools)

const llmRes = async (state) => {
    // instaed of llm.invoke we r using llm with tools
    const response = await llmWithTools.invoke(state.messages)
    return { messages: [response] }
}


// to let ai think whether to use tools or not 
const shouldCountinue = (state) => {

    // ai return tools calls araay , if it needs to use any tools
    const lastMessage=state.messages[state.messages.length-1]

    // if array consits tools , then send it to tol node 
    return lastMessage?.tool_calls?.length ? "toolNode" : "__end__"
    // if(lastMessage.tool_calls.length==0){
    //     return"__end__"
    // }else{
    //     return "toolNode"
    // }
}


// workflow
const graph = new StateGraph(MessagesAnnotation)
.addNode("llm",llmRes)
.addEdge("__start__","llm")
.addNode("toolNode",toolNode)
.addConditionalEdges("llm",shouldCountinue)
.addEdge("toolNode", "llm")
.compile()

export  default graph;