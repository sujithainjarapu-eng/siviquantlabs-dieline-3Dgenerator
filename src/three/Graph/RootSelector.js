export function selectRoot(nodes = []) {
  if (!nodes.length) {
    return null;
  }

  let root = nodes[0];
  let bestScore = -1;

  for (const node of nodes) {
    const panel = node.panel;

    const area =
      (panel.width || 0) *
      (panel.height || 0);

    const degree = node.edges.length;

    // Prefer nodes with more neighbours.
    // If there's a tie, prefer the larger panel.
    const score = degree * 1000000 + area;

    if (score > bestScore) {
      bestScore = score;
      root = node;
    }
  }

  console.log("========== ROOT ==========");
  console.log(
    `Root: ${root.id} | Degree: ${root.edges.length}`
  );

  return root;
}