# Workflow Builder

An interactive workflow builder application built with React and vanilla JavaScript.

## Features

### Core Requirements
- ✅ Visual workflow canvas with tree/flow layout
- ✅ Three node types:
  - **Start**: Root node (cannot be deleted)
  - **Action**: Single step with one outgoing connection
  - **Branch**: Decision point with multiple outgoing connections (True/False)
  - **End**: Final step with no outgoing connections
- ✅ Add nodes after any non-End node
- ✅ Delete nodes (except root) with automatic parent-child reconnection
- ✅ Edit node labels by clicking on them
- ✅ Visual connections between nodes with branch labels

### Bonus Features
- ✅ Save workflow to console
- ✅ Undo/Redo functionality
- ✅ Context-sensitive node creation menu

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Usage

1. **Add a Node**: Click the "+" button on any node (except End nodes) to add a new node
2. **Add to Branch**: For Branch nodes, select which branch (True/False) to add the node to
3. **Edit Label**: Click on any node's label to edit it (root node cannot be edited)
4. **Delete Node**: Click the "×" button on any node (except root) to delete it
5. **Save**: Click the "Save" button to log the workflow structure to the console
6. **Undo/Redo**: Use the Undo/Redo buttons to navigate through workflow history

## Technology Stack

- React 18
- JavaScript
- Vite
- Pure CSS 
- CSS transitions for animations

## Project Structure

```
src/
├── components/
│   ├── Canvas.jsx      # Main canvas component
│   ├── Node.jsx        # Node component
│   ├── Connection.jsx  # Connection/edge component
│   └── *.css           # Component styles
├── utils/
│   └── workflowModel.js # Data model utilities
├── App.jsx             # Main application component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

