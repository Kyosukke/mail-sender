// Shared MCP tool implementations
// This module contains the tool logic that can be used by both
// the MCP server (stdio) and the HTTP API wrapper

export const tools = {
  get_time: {
    name: 'get_time',
    description: 'Get the current server time in ISO 8601 format',
    inputSchema: {
      type: 'object',
      properties: {},
    },
    handler: async (args) => {
      const now = new Date();
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              time: now.toISOString(),
            }, null, 2),
          },
        ],
      };
    },
  },
};

// Get list of all available tools
export function listTools() {
  return {
    tools: Object.values(tools).map(({ name, description, inputSchema }) => ({
      name,
      description,
      inputSchema,
    })),
  };
}

// Call a tool by name
export async function callTool(name, args = {}) {
  const tool = tools[name];
  if (!tool) {
    throw new Error(`Unknown tool: ${name}`);
  }
  return await tool.handler(args);
}
