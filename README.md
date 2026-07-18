# Mind Map · Clon de NotebookLM

Proyecto de ejemplo (Node/Express + React) que reproduce la funcionalidad de
**navegación por nodos** del "Mind Map" de NotebookLM: a partir de un JSON en
forma de árbol se genera un grafo interactivo donde cada nodo se puede
seleccionar, ver su contenido en un panel lateral, y expandir/colapsar sus
ramas.

De momento el JSON está **hardcodeado** en `server/data/graph.json`. La idea
es que ese archivo se sustituya en el futuro por el resultado de analizar un
documento, unas notas, una transcripción, etc. (por ejemplo, con un LLM), pero
el frontend ya está preparado para recibir cualquier árbol con esta forma:

```json
{
  "id": "root",
  "title": "Tema central",
  "summary": "Resumen corto (se ve en el propio nodo)",
  "content": "Texto largo que se muestra en el panel lateral al hacer clic",
  "children": [ /* mismos campos, recursivo */ ]
}
```

## Estructura del proyecto

```
notebooklm-clone/
├── server/              # API Express (sirve el grafo)
│   ├── data/graph.json  # <-- el JSON hardcodeado, edítalo aquí
│   └── server.js
└── client/              # App React (Vite + reactflow)
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── MindMap.jsx     # lienzo ReactFlow
        │   ├── MindNode.jsx    # nodo personalizado
        │   └── DetailPanel.jsx # panel lateral de contenido
        └── lib/
            ├── api.js          # fetch al backend
            └── layout.js       # árbol -> posiciones x/y
```

## Cómo probarlo

Necesitas dos terminales (backend y frontend).

### 1. Backend (API)

```bash
cd server
npm install
npm run dev        # http://localhost:4000
```

Comprueba que funciona en `http://localhost:4000/api/graph`.

### 2. Frontend (React)

En otra terminal:

```bash
cd client
npm install
npm run dev         # http://localhost:5173
```

Abre `http://localhost:5173` en el navegador. La URL de la API se lee de
`client/.env` (`VITE_API_URL`), ya apuntada a `http://localhost:4000`.

## Cómo se navega

- **Clic en un nodo** → abre su contenido completo en el panel lateral derecho.
- **Clic en un nodo con hijos** → además de mostrar su contenido, colapsa o
  expande esa rama (el círculo `+`/`–` en la esquina indica el estado).
- El minimapa y los controles de zoom (abajo a la izquierda) permiten moverse
  por grafos grandes.

## Cambiar los datos

Edita `server/data/graph.json` con cualquier árbol que siga el formato
anterior y reinicia el backend (o usa `npm run dev`, que recarga solo con
`node --watch`). El layout se recalcula automáticamente, no hace falta tocar
el frontend.

## Siguientes pasos (fuera del alcance de esta demo)

- Sustituir el JSON hardcodeado por una llamada real a un LLM que genere el
  árbol a partir de un documento/PDF/transcripción.
- Persistir el grafo en una base de datos en vez de un archivo estático.
- Añadir búsqueda de nodos y "breadcrumbs" de navegación.

## generado cloude

https://claude.ai/chat/89e61018-4f65-41c4-bb1f-d663c75fb4c8

