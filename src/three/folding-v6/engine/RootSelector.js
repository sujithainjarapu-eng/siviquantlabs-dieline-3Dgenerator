export function selectRoot(nodes = []) {
  if (!nodes.length) {
    return null;
  }

  let root = nodes[0];

  for (const node of nodes) {
    if (node.edges.length > root.edges.length) {
      root = node;
    }
  }

  console.log("========== ROOT ==========");
  console.log(
    "Root:",
    root.id,
    "| Degree:",
    root.edges.length
  );

  return root;
}