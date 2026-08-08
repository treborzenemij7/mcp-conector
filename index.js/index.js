const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Endpoint MCP principal
app.post('/mcp', (req, res) => {
    const data = req.body;
    console.log("Datos recibidos en el servidor:", data);

    res.status(200).json({
        status: "success",
        message: "Endpoint MCP activo y a la espera de instrucciones de formato."
    });
});

app.listen(PORT, () => {
    console.log(`Servidor de conexión ejecutándose en el puerto ${PORT}`);
});