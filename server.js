const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Tu API Key de Anthropic — ponla aquí o en variable de entorno
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || 'sk-ant-AQUI-VA-TU-API-KEY';

app.use(cors());
app.use(express.json());

// Sirve tu página HTML
app.use(express.static(path.join(__dirname)));

// Proxy endpoint — el chatbot llama a /api/chat en vez de Anthropic directo
app.post('/api/chat', async (req, res) => {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error al llamar Anthropic:', err);
    res.status(500).json({ error: 'Error de conexión con la IA' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Impulsa IA corriendo en http://localhost:${PORT}`);
});
