import express from "express";
import cors from "cors";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GRAPH_PATH = path.join(__dirname, "data", "graph.json");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// En un caso real, este JSON vendría de una base de datos, de un análisis
// de documentos (PDF, notas, etc.) o de una llamada a un LLM. Aquí está
// hardcodeado en server/data/graph.json para poder probar el flujo completo.
app.get("/api/graph", async (_req, res) => {
  try {
    const raw = await readFile(GRAPH_PATH, "utf-8");
    res.json(JSON.parse(raw));
  } catch (err) {
    console.error("Error leyendo el grafo:", err);
    res.status(500).json({ error: "No se pudo cargar el grafo" });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`API del mind map escuchando en http://localhost:${PORT}`);
});
