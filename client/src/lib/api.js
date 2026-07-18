const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function fetchGraph() {
  const res = await fetch(`${API_URL}/api/graph`);
  if (!res.ok) {
    throw new Error(`No se pudo cargar el grafo (${res.status})`);
  }
  return res.json();
}
