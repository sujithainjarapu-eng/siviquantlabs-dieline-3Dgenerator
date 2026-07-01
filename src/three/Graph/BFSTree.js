export function buildBFSTree(root) {
  if (!root) {
    return null;
  }

  // ===============================
  // Reset all nodes
  // ===============================

  const resetQueue = [root];
  const resetVisited = new Set();

  while (resetQueue.length) {
    const node = resetQueue.shift();

    if (resetVisited.has(node.id)) {
      continue;
    }

    resetVisited.add(node.id);

    node.reset();

    node.edges.forEach((edge) => {
      resetQueue.push(edge.to);
    });
  }

  // ===============================
  // BFS
  // ===============================

  const queue = [];

  root.visited = true;
  root.depth = 0;

  queue.push(root);

  while (queue.length) {
    const current = queue.shift();

    current.edges.forEach((edge) => {
      const child = edge.to;

      if (child.visited) {
        return;
      }

      child.visited = true;

      child.parent = current;

      child.depth = current.depth + 1;

      child.foldSide = edge.side;

      child.hingeStart = edge.start;

      child.hingeEnd = edge.end;

      current.addChild(child);

      queue.push(child);
    });
  }

  console.log("========== BFS ==========");

  function print(node) {
    console.log(
      `Node ${node.id}`,
      node.children.map((c) => c.id)
    );

    node.children.forEach(print);
  }

  print(root);

  return root;
}