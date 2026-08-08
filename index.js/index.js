import express from 'express';
import cors from 'cors';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Habilitar CORS para permitir conexiones externas
app.use(cors());
app.use(express.json());

const mcpServer = new McpServer({
  name: 'MiConectorPersonal',
  version: '1.0.0',
});

let transport;

app.get('/mcp', async (req, res) => {
  try {
    transport = new SSEServerTransport('/mcp/messages', res);
    await mcpServer.connect(transport);
    console.log("Conexión SSE establecida con éxito.");
  } catch (error) {
    console.error("Error al establecer la conexión SSE:", error);
    res.status(500).send("Error interno del servidor");
  }
});

app.post('/mcp/messages', async (req, res) => {
  if (transport) {
    await transport.handlePostMessage(req, res);
  } else {
    res.status(500).send('Transporte no inicializado.');
  }
});

app.listen(PORT, () => {
  console.log(`Servidor MCP ejecutándose en el puerto ${PORT}`);
});