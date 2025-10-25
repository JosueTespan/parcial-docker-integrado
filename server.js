const express = require('express');
const { Client } = require('pg');
const app = express();
const PORT = process.env.PORT || 3000;

const estudiante = {
  nombre: "JOSUE ISRAEL TESPAN RODRIGUEZ",
  expediente: "25761",
  codigo: "TR22-I04-001"
};

app.get('/', (req, res) => {
  res.json({
    estudiante,
    curso: "Implantación de Sistemas",
    parcial: "Segundo Parcial - Ejercicio 3"
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/db-check', async (req, res) => {
  const client = new Client({
    host: process.env.DB_HOST || 'db',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
    user: process.env.DB_USER || 'admin',
    password: process.env.DB_PASSWORD || '12345',
    database: process.env.DB_NAME || 'parcial_db'
  });

  try {
    await client.connect();
    const result = await client.query(
      'SELECT NOW() AS ahora, COUNT(*) AS total_estudiantes FROM estudiantes;'
    );
    await client.end();
    res.json({ status: 'DB_OK', detalles: result.rows[0] });
  } catch (err) {
    res.status(500).json({ status: 'DB_ERROR', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://0.0.0.0:${PORT}`);
});

