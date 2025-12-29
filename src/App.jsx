import React, { useState, useCallback } from 'react';
import Canvas from './components/Canvas';
import {
  createNode,
  findNode,
  findParent,
  findBranchContainingNode,
  NODE_TYPES
} from './utils/workflowModel';
import './App.css';

function App() {
  const [workflow, setWorkflow] = useState(() => {
    // Initialize with a Start node
    return createNode('start-1', NODE_TYPES.START, 'Start');
  });

  const [history, setHistory] = useState([JSON.parse(JSON.stringify(workflow))]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const saveToHistory = useCallback((newWorkflow) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(newWorkflow)));
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  const handleAddNode = useCallback((parentId, nodeType, branchId = null) => {
    setWorkflow(prevWorkflow => {
      const newWorkflow = JSON.parse(JSON.stringify(prevWorkflow));
      const parent = findNode(newWorkflow, parentId);
      
      if (!parent) return prevWorkflow;

      const newNodeId = `${nodeType}-${Date.now()}`;
      const newNode = createNode(newNodeId, nodeType, 
        nodeType === NODE_TYPES.ACTION ? 'New Action' :
        nodeType === NODE_TYPES.BRANCH ? 'New Condition' :
        'End'
      );

      if (branchId && parent.branches) {
        // Add to specific branch
        const branch = parent.branches.find(b => b.id === branchId);
        if (branch) {
          branch.children.push(newNode);
        }
      } else if (parent.type === NODE_TYPES.BRANCH && parent.branches) {
        // If parent is branch but no branchId specified, add to first branch
        parent.branches[0].children.push(newNode);
      } else {
        // Regular child addition
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(newNode);
      }

      saveToHistory(newWorkflow);
      return newWorkflow;
    });
  }, [saveToHistory]);

  const handleDeleteNode = useCallback((nodeId) => {
    setWorkflow(prevWorkflow => {
      const newWorkflow = JSON.parse(JSON.stringify(prevWorkflow));
      
      // Cannot delete root node
      if (newWorkflow.id === nodeId) {
        return prevWorkflow;
      }

      const nodeToDelete = findNode(newWorkflow, nodeId);
      if (!nodeToDelete) return prevWorkflow;

      // Find parent and branch info
      const branchInfo = findBranchContainingNode(newWorkflow, nodeId);
      const parent = findParent(newWorkflow, nodeId);

      if (!parent) return prevWorkflow;

      // Get children of deleted node
      const childrenToReconnect = [];
      if (nodeToDelete.children) {
        childrenToReconnect.push(...nodeToDelete.children);
      }
      if (nodeToDelete.branches) {
        nodeToDelete.branches.forEach(branch => {
          if (branch.children) {
            childrenToReconnect.push(...branch.children);
          }
        });
      }

      // Remove node from parent
      if (branchInfo && branchInfo.branch) {
        // Remove from branch
        const branchIndex = branchInfo.branch.children.findIndex(c => c.id === nodeId);
        if (branchIndex !== -1) {
          branchInfo.branch.children.splice(branchIndex, 1);
          // Reconnect children to the same branch
          branchInfo.branch.children.push(...childrenToReconnect);
        }
      } else if (parent.children) {
        // Remove from regular children
        const childIndex = parent.children.findIndex(c => c.id === nodeId);
        if (childIndex !== -1) {
          parent.children.splice(childIndex, 1);
          // Reconnect children to parent
          parent.children.splice(childIndex, 0, ...childrenToReconnect);
        }
      }

      saveToHistory(newWorkflow);
      return newWorkflow;
    });
  }, [saveToHistory]);

  const handleEditLabel = useCallback((nodeId, newLabel) => {
    setWorkflow(prevWorkflow => {
      const newWorkflow = JSON.parse(JSON.stringify(prevWorkflow));
      const node = findNode(newWorkflow, nodeId);
      if (node) {
        node.label = newLabel;
      }
      saveToHistory(newWorkflow);
      return newWorkflow;
    });
  }, [saveToHistory]);

  const handleSave = useCallback(() => {
    console.log('Workflow Structure:', JSON.stringify(workflow, null, 2));
    alert('Workflow saved! Check the console for the data structure.');
  }, [workflow]);

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setWorkflow(JSON.parse(JSON.stringify(history[newIndex])));
    }
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setWorkflow(JSON.parse(JSON.stringify(history[newIndex])));
    }
  }, [history, historyIndex]);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Workflow Builder</h1>
        <div className="app__controls">
          <button
            className="app__btn app__btn--secondary"
            onClick={handleUndo}
            disabled={!canUndo}
            title="Undo"
          >
            ↶ Undo
          </button>
          <button
            className="app__btn app__btn--secondary"
            onClick={handleRedo}
            disabled={!canRedo}
            title="Redo"
          >
            ↷ Redo
          </button>
          <button
            className="app__btn app__btn--primary"
            onClick={handleSave}
            title="Save workflow to console"
          >
            💾 Save
          </button>
        </div>
      </header>
      <main className="app__main">
        <Canvas
          workflow={workflow}
          onAddNode={handleAddNode}
          onDeleteNode={handleDeleteNode}
          onEditLabel={handleEditLabel}
        />
      </main>
    </div>
  );
}

export default App;

