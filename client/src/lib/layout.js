const X_GAP = 300;
const Y_GAP = 110;

function visit(node, depth, collapsedIds, nodes, edges, cursor) {
  const isCollapsed = collapsedIds.has(node.id);
  const visibleChildren = !isCollapsed && node.children ? node.children : [];

  let y;
  if (visibleChildren.length === 0) {
    y = cursor.value * Y_GAP;
    cursor.value += 1;
  } else {
    const childYs = visibleChildren.map((child) => {
      const childY = visit(child, depth + 1, collapsedIds, nodes, edges, cursor);
      edges.push({
        id: `${node.id}->${child.id}`,
        source: node.id,
        target: child.id,
        type: "smoothstep",
        style: { stroke: "var(--edge-color)", strokeWidth: 1.5 }
      });
      return childY;
    });
    y = (childYs[0] + childYs[childYs.length - 1]) / 2;
  }

  nodes.push({
    id: node.id,
    type: "mindNode",
    position: { x: depth * X_GAP, y },
    data: {
      title: node.title,
      summary: node.summary,
      hasChildren: Boolean(node.children && node.children.length),
      collapsed: isCollapsed,
      isRoot: depth === 0
    }
  });

  return y;
}

// Recorre el árbol y devuelve { nodes, edges } listos para ReactFlow,
// ocultando los hijos de cualquier id presente en collapsedIds.
export function buildLayout(root, collapsedIds) {
  const nodes = [];
  const edges = [];
  visit(root, 0, collapsedIds, nodes, edges, { value: 0 });
  return { nodes, edges };
}

// Índice plano id -> nodo original (con su "content" completo) para poder
// mostrar el detalle en el panel lateral al hacer clic.
export function indexById(root) {
  const map = new Map();
  function walk(node) {
    map.set(node.id, node);
    (node.children || []).forEach(walk);
  }
  walk(root);
  return map;
}
