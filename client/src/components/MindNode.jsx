import { Handle, Position } from "reactflow";

function MindNode({ data, selected }) {
  const { title, summary, hasChildren, collapsed, isRoot } = data;

  return (
    <div className={`mind-node ${isRoot ? "mind-node--root" : ""} ${selected ? "mind-node--selected" : ""}`}>
      {!isRoot && <Handle type="target" position={Position.Left} />}
      <div className="mind-node__title">{title}</div>
      {summary && <div className="mind-node__summary">{summary}</div>}
      {hasChildren && (
        <span className={`mind-node__toggle ${collapsed ? "is-collapsed" : ""}`} aria-hidden="true">
          {collapsed ? "+" : "–"}
        </span>
      )}
      {hasChildren && <Handle type="source" position={Position.Right} />}
    </div>
  );
}

export default MindNode;
