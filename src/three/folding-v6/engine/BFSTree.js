export function buildBFSTree(root) {
  if (!root) {
    return null;
  }

  // Reset all nodes
  const queue = [root];

  root.parent = null;
  root.children = [];
  root.visited = true;
  root.depth = 0;

  while (queue.length > 0) {
    const node = queue.shift();

    for (const edge of node.edges) {
      const next = edge.to;

      if (next.visited) {
        continue;
      }

      next.visited = true;
      next.parent = node;
      next.depth = node.depth + 1;

      next.foldSide = edge.side;

      node.children.push(next);

      queue.push(next);
    }
  }

  console.log("========== BFS ==========");

  printTree(root);

  return root;
}

function printTree(node) {
  console.log(
    `Node ${node.id}`,
    node.children.map((c) => c.id)
  );

  node.children.forEach(printTree);
}