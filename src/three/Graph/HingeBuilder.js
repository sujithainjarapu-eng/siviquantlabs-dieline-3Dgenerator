export function buildHinges(root) {
  if (!root) {
    return null;
  }

  function visit(node) {
    node.children.forEach((child) => {
      // Ensure hinge information exists.
      // BFSTree normally sets these from the connecting edge.
      if (!child.hingeStart || !child.hingeEnd) {
        const edge = node.edges.find(
          (e) => e.to.id === child.id
        );

        if (edge) {
          child.hingeStart = edge.start;
          child.hingeEnd = edge.end;
          child.foldSide = edge.side;
        }
      }

      visit(child);
    });
  }

  visit(root);

  return root;
}