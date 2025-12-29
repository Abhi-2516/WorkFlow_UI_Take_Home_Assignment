import React, { useState } from 'react';
import './Node.css';

function Node({ node, onAddNode, onDeleteNode, onEditLabel, isRoot }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.label);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showBranchMenu, setShowBranchMenu] = useState(null);

  const handleLabelClick = () => {
    if (!isRoot) {
      setIsEditing(true);
      setEditValue(node.label);
    }
  };

  const handleLabelSubmit = (e) => {
    e.preventDefault();
    if (editValue.trim()) {
      onEditLabel(node.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleLabelCancel = () => {
    setEditValue(node.label);
    setIsEditing(false);
  };

  const handleAddClick = (e) => {
    e.stopPropagation();
    if (node.type === 'branch') {
      setShowBranchMenu(true);
    } else {
      setShowAddMenu(true);
    }
  };

  const handleAddNodeType = (type, branchId = null) => {
    onAddNode(node.id, type, branchId);
    setShowAddMenu(false);
    setShowBranchMenu(null);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this node?')) {
      onDeleteNode(node.id);
    }
  };

  const getNodeClass = () => {
    const baseClass = 'workflow-node';
    const typeClass = `workflow-node--${node.type}`;
    return `${baseClass} ${typeClass}`;
  };

  const canAddNode = node.type !== 'end';
  const canDeleteNode = !isRoot;

  return (
    <div
      className={getNodeClass()}
      style={{
        left: `${node.position.x}px`,
        top: `${node.position.y}px`,
      }}
    >
      <div className="workflow-node__content">
        {isEditing ? (
          <form onSubmit={handleLabelSubmit} className="workflow-node__edit-form">
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleLabelCancel}
              autoFocus
              className="workflow-node__edit-input"
            />
          </form>
        ) : (
          <div
            className="workflow-node__label"
            onClick={handleLabelClick}
            title={isRoot ? 'Root node (cannot be edited)' : 'Click to edit'}
          >
            {node.label}
          </div>
        )}
      </div>

      {canAddNode && (
        <button
          className="workflow-node__add-btn"
          onClick={handleAddClick}
          title="Add new node"
        >
          +
        </button>
      )}

      {canDeleteNode && (
        <button
          className="workflow-node__delete-btn"
          onClick={handleDelete}
          title="Delete node"
        >
          ×
        </button>
      )}

      {showAddMenu && (
        <div className="workflow-node__menu">
          <button
            className="workflow-node__menu-item"
            onClick={() => handleAddNodeType('action')}
          >
            Add Action
          </button>
          <button
            className="workflow-node__menu-item"
            onClick={() => handleAddNodeType('branch')}
          >
            Add Branch
          </button>
          <button
            className="workflow-node__menu-item"
            onClick={() => handleAddNodeType('end')}
          >
            Add End
          </button>
          <button
            className="workflow-node__menu-item workflow-node__menu-item--cancel"
            onClick={() => setShowAddMenu(false)}
          >
            Cancel
          </button>
        </div>
      )}

      {showBranchMenu && node.branches && (
        <div className="workflow-node__menu workflow-node__menu--branch">
          {node.branches.map((branch) => (
            <div key={branch.id} className="workflow-node__branch-menu">
              <div className="workflow-node__branch-label">{branch.label}</div>
              <div className="workflow-node__branch-actions">
                <button
                  className="workflow-node__menu-item"
                  onClick={() => handleAddNodeType('action', branch.id)}
                >
                  Action
                </button>
                <button
                  className="workflow-node__menu-item"
                  onClick={() => handleAddNodeType('branch', branch.id)}
                >
                  Branch
                </button>
                <button
                  className="workflow-node__menu-item"
                  onClick={() => handleAddNodeType('end', branch.id)}
                >
                  End
                </button>
              </div>
            </div>
          ))}
          <button
            className="workflow-node__menu-item workflow-node__menu-item--cancel"
            onClick={() => setShowBranchMenu(null)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default Node;

