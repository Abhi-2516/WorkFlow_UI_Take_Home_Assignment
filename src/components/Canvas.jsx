import React, { useMemo } from 'react';
import Node from './Node';
import Connection from './Connection';
import { getAllNodes, calculateLayout } from '../utils/workflowModel';
import './Canvas.css';

function Canvas({ workflow, onAddNode, onDeleteNode, onEditLabel }) {
  // Calculate layout and get all nodes
  const { nodes, connections } = useMemo(() => {
    const layoutRoot = JSON.parse(JSON.stringify(workflow));
    calculateLayout(layoutRoot, 400, 100, 200, 100, 300, 150);
    const allNodes = getAllNodes(layoutRoot);

    // Build connections
    const conns = [];
    
    function buildConnections(node) {
      if (node.children) {
        node.children.forEach(child => {
          const childNode = allNodes.find(n => n.id === child.id);
          if (childNode) {
            conns.push({
              from: node,
              to: childNode,
              branchLabel: null
            });
            buildConnections(child);
          }
        });
      }

      if (node.branches) {
        node.branches.forEach((branch, branchIndex) => {
          branch.children.forEach(child => {
            const childNode = allNodes.find(n => n.id === child.id);
            if (childNode) {
              conns.push({
                from: node,
                to: childNode,
                branchLabel: branch.label,
                branchIndex: branchIndex,
                totalBranches: node.branches.length
              });
              buildConnections(child);
            }
          });
        });
      }
    }

    buildConnections(layoutRoot);
    
    return { nodes: allNodes, connections: conns };
  }, [workflow]);

  return (
    <div className="workflow-canvas">
      <svg className="workflow-canvas__svg">
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 10 3, 0 6" fill="#666" />
          </marker>
        </defs>
        {connections.map((conn, index) => (
          <Connection
            key={`conn-${conn.from.id}-${conn.to.id}-${index}`}
            from={conn.from}
            to={conn.to}
            branchLabel={conn.branchLabel}
            branchIndex={conn.branchIndex}
            totalBranches={conn.totalBranches}
          />
        ))}
      </svg>
      <div className="workflow-canvas__nodes">
        {nodes.map((node) => (
          <Node
            key={node.id}
            node={node}
            onAddNode={onAddNode}
            onDeleteNode={onDeleteNode}
            onEditLabel={onEditLabel}
            isRoot={node.id === workflow.id}
          />
        ))}
      </div>
    </div>
  );
}

export default Canvas;

