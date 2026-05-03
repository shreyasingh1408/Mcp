import { McpServer } from '@modelcontextprotocol/server';
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';

const server = new McpServer({ 
  name: 'greeting-server',
  version: '1.0.0' 
});


server.registerTool("addTwoNumbers",{
  title:"Add Two Numbers",
  description:"Adds two numbers together",
  inputSchema:z.object({
    a:z.number().describe("The first number to add"),
    b:z.number().describe("The second number to add")
  }),
},

async ({a,b})=>{
  return {
    content:[ {type:"text",text:String(a+b)}]
  }
}
  
);


const transport = new StdioServerTransport();
await server.connect(transport);


