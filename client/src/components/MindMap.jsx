import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import "reactflow/dist/style.css";
import MindNode from "./MindNode.jsx";

const nodeTypes = { mindNode: MindNode };

function MindMap({ nodes, edges, onNodeClick }) {
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodeClick={(_event, node) => onNodeClick(node)}
      fitView
      fitViewOptions={{ padding: 0.3 }}
      proOptions={{ hideAttribution: true }}
      minZoom={0.3}
      maxZoom={1.5}
    >
      <Background color="var(--grid-dot)" gap={24} size={1} />
      <Controls showInteractive={false} />
      <MiniMap
        pannable
        zoomable
        nodeColor="var(--accent)"
        maskColor="rgba(10, 14, 22, 0.75)"
        style={{ background: "var(--panel-bg)" }}
      />
    </ReactFlow>
  );
}

export default MindMap;
