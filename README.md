# VectorShift Frontend Technical Assessment

This repository contains my implementation of the VectorShift Frontend Technical Assessment using:

- Frontend: React + React Flow + Zustand + TailwindCSS
- Backend: Python + FastAPI

The solution is structured to directly map to all 4 assignment parts, while also adding a few pragmatic quality-of-life improvements (state persistence, loading/error states, reusable configs).

## Project Structure

```text
frontend_technical_assessment/
├── backend/
│   ├── main.py
│   └── venv/ (local virtual environment)
├── frontend/
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── store.js
│       ├── components/ui/
│       │   └── NodeField.jsx
│       ├── nodes/
│       │   ├── BaseNode.jsx
│       │   ├── InputNode.jsx
│       │   ├── OutputNode.jsx
│       │   ├── LLMNode.jsx
│       │   ├── TextNode.jsx
│       │   ├── DelayNode.jsx
│       │   ├── FilterNode.jsx
│       │   ├── MapNode.jsx
│       │   ├── LoggerNode.jsx
│       │   ├── MergeNode.jsx
│       │   └── registry.js
│       └── pipeline/
│           ├── UI.jsx
│           ├── Toolbar.jsx
│           ├── DraggableNode.jsx
│           └── Submit.jsx

```

## Assignment Mapping

## Part 1: Node Abstraction

### What was built

- A reusable node wrapper component: `frontend/src/nodes/BaseNode.jsx`
- A reusable form-field component: `frontend/src/components/ui/NodeField.jsx`
- A centralized node registry: `frontend/src/nodes/registry.js`
- Five new custom nodes:
  - `DelayNode`
  - `FilterNode`
  - `MapNode`
  - `LoggerNode`
  - `MergeNode`

### Why this approach

- `BaseNode` removes repeated boilerplate for card layout, handles, and styling.
- `NodeField` standardizes input/select/textarea behavior and visual consistency.
- `registry.js` makes adding/changing nodes scalable and avoids scattered config.
- This design makes future node creation mostly configuration-driven instead of copy-paste-heavy.

## Part 2: Styling

### What was built

- Unified theme variables in `frontend/src/index.css` (`--bg-*`, `--text-*`, `--accent-*`)
- Styled node cards, toolbar, controls, minimap colors, and submit/result UI.
- Visual consistency via shared components and utility classes.

### Why this approach

- A shared design token layer keeps colors and contrast consistent.
- Reusable styling primitives reduce drift between components.
- Registry-based node color mapping keeps minimap appearance deterministic per node type.

## Part 3: Text Node Logic

### What was built

- `TextNode` width adapts to content length.
- `TextNode` textarea height auto-grows to fit content.
- Variable parsing using `{{ variableName }}` format with JS-valid variable pattern.
- Dynamic left-side handles generated for detected variables.
- Existing invalid variable connections are cleaned up when variables change.

### Why this approach

- Auto-sizing improves readability while editing larger prompts/templates.
- Dynamic handles support variable-driven pipelines without manual handle setup.
- Edge cleanup prevents stale/broken connections after text changes.

## Part 4: Backend Integration

### What was built

- Frontend submit flow in `frontend/src/pipeline/Submit.jsx` sends `{ nodes, edges }` to:
  - `POST /pipelines/parse`
- Backend endpoint in `backend/main.py` returns:
  - `num_nodes`
  - `num_edges`
  - `is_dag`
- DAG validation implemented with topological traversal (in-degree/Kahn-style approach).
- Frontend shows response in a user-friendly modal.

### Why this approach

- Keeps API payload simple and aligned with assignment contract.
- DAG check on backend gives deterministic validation independent of UI assumptions.
- Modal response offers better UX than a raw browser alert while preserving required information.

## Additional Improvements

- Zustand store field sync from node-local state to global pipeline state.
- Zustand `persist` middleware in `frontend/src/store.js`:
  - Pipeline survives browser refresh (`nodes`, `edges`, `nodeIDs`).
- Submit button now has loading and error states.

## How to Run

## Prerequisites

- Node.js 18+ and npm
- Python 3.10+ (3.13 also works in this repo)

## 1) Run Backend (FastAPI)

From repo root:

```bash
cd backend
```

If `uvicorn` is available in your active environment:

```bash
uvicorn main:app --reload
```

or

```bash
./venv/bin/uvicorn main:app --reload
```

Or activate venv first:

```bash
source venv/bin/activate
uvicorn main:app --reload
```

If `uvicorn` is not available in your active environment then first run:

```bash
pip install fastapi uvicorn
```

Backend runs at `http://localhost:8000`.

## 2) Run Frontend (React)

Open a second terminal from repo root:

```bash
cd frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000`.

## 3) Test End-to-End

1. Drag nodes from toolbar into canvas.
2. Connect handles to create a pipeline.
3. Click `Submit`.
4. Verify returned `num_nodes`, `num_edges`, and `is_dag` in the result modal.

## Notes

- State persistence is enabled; if you want a clean canvas, clear localStorage key `pipeline-store` or implement a reset action.
- Both frontend and backend must be running for submit/parse to work.
