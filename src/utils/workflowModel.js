// Workflow data model utilities

export const NODE_TYPES = {
  START: 'start',
  ACTION: 'action',
  BRANCH: 'branch',
  END: 'end'
};

// Create a new node
export function createNode(id, type, label, position = { x: 0, y: 0 }) {
  const node = {
    id,
    type,
    label,
    position,
    children: []
  };

  // Branch nodes have multiple branches (e.g., 'True' and 'False')
  if (type === NODE_TYPES.BRANCH) {
    node.branches = [
      { id: `${id}-branch-0`, label: 'True', children: [] },
      { id: `${id}-branch-1`, label: 'False', children: [] }
    ];
  }

  return node;
}

// Find a node by ID in the workflow tree
export function findNode(root, nodeId) {
  if (root.id === nodeId) {
    return root;
  }

  if (root.children) {
    for (const child of root.children) {
      const found = findNode(child, nodeId);
      if (found) return found;
    }
  }

  if (root.branches) {
    for (const branch of root.branches) {
      for (const child of branch.children) {
        const found = findNode(child, nodeId);
        if (found) return found;
      }
    }
  }

  return null;
}

// Find parent of a node
export function findParent(root, nodeId, parent = null) {
  if (root.id === nodeId) {
    return parent;
  }

  if (root.children) {
    for (const child of root.children) {
      const found = findParent(child, nodeId, root);
      if (found !== null) return found;
    }
  }

  if (root.branches) {
    for (const branch of root.branches) {
      for (const child of branch.children) {
        const found = findParent(child, nodeId, root);
        if (found !== null) return found;
      }
    }
  }

  return null;
}

// Find which branch contains a node
export function findBranchContainingNode(root, nodeId) {
  if (root.branches) {
    for (const branch of root.branches) {
      for (const child of branch.children) {
        if (child.id === nodeId) {
          return { parent: root, branch };
        }
        const found = findBranchContainingNode(child, nodeId);
        if (found) return found;
      }
    }
  }

  if (root.children) {
    for (const child of root.children) {
      const found = findBranchContainingNode(child, nodeId);
      if (found) return found;
    }
  }

  return null;
}

// Get all nodes in a flat array for rendering
export function getAllNodes(root, nodes = []) {
  nodes.push(root);

  if (root.children) {
    root.children.forEach(child => getAllNodes(child, nodes));
  }

  if (root.branches) {
    root.branches.forEach(branch => {
      branch.children.forEach(child => getAllNodes(child, nodes));
    });
  }

  return nodes;
}

// Calculate positions for tree layout
export function calculateLayout(root, startX = 400, startY = 100, nodeWidth = 200, nodeHeight = 100, spacingX = 300, spacingY = 150) {
  let currentY = startY;

  function layoutNode(node, x, y, isBranchChild = false) {
    node.position = { x, y };
    currentY = Math.max(currentY, y + spacingY);

    if (node.type === NODE_TYPES.BRANCH && node.branches) {
      // Layout branches side by side
      const branchCount = node.branches.length;
      const totalWidth = (branchCount - 1) * spacingX;
      const startBranchX = x - totalWidth / 2;

      node.branches.forEach((branch, index) => {
        const branchX = startBranchX + index * spacingX;
        const branchStartY = y + nodeHeight + spacingY;

        if (branch.children.length > 0) {
          branch.children.forEach((child, childIndex) => {
            layoutNode(child, branchX, branchStartY, true);
          });
        }
      });
    } else if (node.children && node.children.length > 0) {
      // Center children below parent
      const childCount = node.children.length;
      const totalWidth = (childCount - 1) * spacingX;
      const startChildX = x - totalWidth / 2;

      node.children.forEach((child, index) => {
        const childX = childCount === 1 ? x : startChildX + index * spacingX;
        layoutNode(child, childX, y + spacingY, isBranchChild);
      });
    }
  }

  layoutNode(root, startX, startY);
  return root;
}

