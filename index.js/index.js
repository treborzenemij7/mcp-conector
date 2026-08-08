import express from 'express';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Inicialización del servidor MCP
const mcpServer = new McpServer({
  name: 'MiConectorPersonal',
  version: '1.0.0',
});

let transport;

// Ruta principal que Gemini intentará leer para abrir la conexión SSE
app.get('/mcp', async (req, res) => {
  transport = new SSEServerTransport('/mcp/messages', res);
  await mcpServer.connect(transport);
  console.log("Gemini se ha conectado al servidor MCP.");
});

// Ruta secundaria obligatoria para recibir los mensajes del protocolo
app.post('/mcp/messages', async (req, res) => {
  if (transport) {
    await transport.handlePostMessage(req, res);
  } else {
    res.status(500).send('El transporte MCP no está inicializado.');
  }
});

app.listen(PORT, () => {
  console.log(`Servidor MCP ejecutándose en el puerto ${PORT}`);
});