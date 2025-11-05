// src/server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { verifyToken } from './middlewares/authToken.js'


dotenv.config();

// Criando o app Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(verifyToken);

app.get('/', (req, res) => {
    res.send('Bem-vindo ao sistema de automações castelão!');
});

const PORT = process.env.PORT || 4000;

// Inicia o servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
