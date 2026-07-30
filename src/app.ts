import express from "express";

const app = express();

// Middleware para procesar JSON
app.use(express.json());

export default app;