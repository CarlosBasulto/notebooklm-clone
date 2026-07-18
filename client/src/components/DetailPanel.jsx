function DetailPanel({ node, onClose }) {
  if (!node) {
    return (
      <aside className="detail-panel detail-panel--empty">
        <p>Selecciona un nodo del mapa para leer su contenido.</p>
      </aside>
    );
  }

  return (
    <aside className="detail-panel">
      <button className="detail-panel__close" onClick={onClose} aria-label="Cerrar detalle">
        ×
      </button>
      <span className="detail-panel__eyebrow">Nodo seleccionado</span>
      <h2 className="detail-panel__title">{node.title}</h2>
      <p className="detail-panel__content">{node.content}</p>
      {node.children && node.children.length > 0 && (
        <div className="detail-panel__children">
          <span className="detail-panel__eyebrow">Ramifica en</span>
          <ul>
            {node.children.map((child) => (
              <li key={child.id}>{child.title}</li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

export default DetailPanel;
