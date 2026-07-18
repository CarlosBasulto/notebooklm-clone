import { useEffect, useMemo, useState } from "react";
import { ReactFlowProvider } from "reactflow";
import MindMap from "./components/MindMap.jsx";
import DetailPanel from "./components/DetailPanel.jsx";
import { fetchGraph } from "./lib/api.js";
import { buildLayout, indexById } from "./lib/layout.js";

function App() {
  const [graph, setGraph] = useState(null);
  const [collapsedIds, setCollapsedIds] = useState(() => new Set());
  const [selectedId, setSelectedId] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetchGraph()
      .then((data) => {
        setGraph(data);
        setSelectedId(data.id);
        setStatus("ready");
      })
      .catch((err) => {
        console.error(err);
        setStatus("error");
      });
  }, []);

  const nodeIndex = useMemo(() => (graph ? indexById(graph) : new Map()), [graph]);

  const { nodes, edges } = useMemo(() => {
    if (!graph) return { nodes: [], edges: [] };
    return buildLayout(graph, collapsedIds);
  }, [graph, collapsedIds]);

  const selectedNode = selectedId ? nodeIndex.get(selectedId) : null;

  function handleNodeClick(flowNode) {
    const id = flowNode.id;
    setSelectedId(id);

    const original = nodeIndex.get(id);
    if (!original?.children?.length) return;

    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="app">
      <header className="app__header">
        <div>
          <span className="app__eyebrow">Mapa mental · demo</span>
          <h1 className="app__title">Clon de NotebookLM</h1>
        </div>
        <p className="app__hint">Clic en un nodo para ver su contenido y expandir o colapsar sus ramas.</p>
      </header>

      <main className="app__body">
        {status === "loading" && <div className="app__status">Cargando grafo…</div>}
        {status === "error" && (
          <div className="app__status app__status--error">
            No se pudo conectar con la API. ¿Está arrancado el servidor en <code>server/</code>?
          </div>
        )}
        {status === "ready" && (
          <>
            <div className="app__canvas">
              <ReactFlowProvider>
                <MindMap nodes={nodes} edges={edges} onNodeClick={handleNodeClick} />
              </ReactFlowProvider>
            </div>
            <DetailPanel node={selectedNode} onClose={() => setSelectedId(null)} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
