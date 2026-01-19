import express from 'express';
import { listTools, callTool } from './mcp-tools.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Basic GET endpoint that returns the current server time
app.get('/time', (req, res) => {
  const now = new Date();

  res.json({
    time: now.toISOString(),
  });
});

// MCP Tools API endpoints for n8n integration

// List all available MCP tools
app.get('/mcp/tools', (req, res) => {
  try {
    const tools = listTools();
    res.json(tools);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Call an MCP tool
app.post('/mcp/tools/:toolName', async (req, res) => {
  try {
    const { toolName } = req.params;
    const args = req.body || {};

    const result = await callTool(toolName, args);
    
    // Extract the text content from MCP response format
    const textContent = result.content?.[0]?.text;
    if (textContent) {
      try {
        // Try to parse as JSON for cleaner response
        const parsed = JSON.parse(textContent);
        res.json(parsed);
      } catch {
        // If not JSON, return as text
        res.json({ result: textContent });
      }
    } else {
      res.json(result);
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Convenience endpoint for get_time tool (GET request)
app.get('/mcp/tools/get_time', async (req, res) => {
  try {
    const result = await callTool('get_time', {});
    const textContent = result.content?.[0]?.text;
    if (textContent) {
      const parsed = JSON.parse(textContent);
      res.json(parsed);
    } else {
      res.json(result);
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`MCP Tools API available at http://localhost:${PORT}/mcp/tools`);
});

