import React from 'react';
import './Connection.css';

function Connection({ from, to, branchLabel = null, branchIndex = null, totalBranches = 0 }) {
  // Node dimensions (matching CSS)
  const nodeWidth = 180;
  const nodeHeight = 100;
  
  // Calculate starting point
  let fromX = from.position.x + nodeWidth / 2;
  const fromY = from.position.y + nodeHeight;
  
  // For branch nodes, offset the connection start point based on branch index
  if (branchLabel && totalBranches > 1) {
    const spacing = nodeWidth / (totalBranches + 1);
    fromX = from.position.x + spacing * (branchIndex + 1);
  }
  
  const toX = to.position.x + nodeWidth / 2;
  const toY = to.position.y;

  // Calculate control points for smooth curve
  const midY = (fromY + toY) / 2;
  const controlY1 = fromY + 50;
  const controlY2 = toY - 50;

  const path = `M ${fromX} ${fromY} C ${fromX} ${controlY1}, ${toX} ${controlY2}, ${toX} ${toY}`;

  return (
    <g className="workflow-connection">
      <path
        d={path}
        className="workflow-connection__line"
        fill="none"
        strokeWidth="2"
        markerEnd="url(#arrowhead)"
      />
      {branchLabel && (
        <text
          x={(fromX + toX) / 2}
          y={midY - 10}
          className="workflow-connection__label"
          textAnchor="middle"
        >
          {branchLabel}
        </text>
      )}
    </g>
  );
}

export default Connection;

