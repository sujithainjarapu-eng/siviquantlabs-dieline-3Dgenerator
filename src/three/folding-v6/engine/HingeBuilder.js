export function buildHinges(root) {
  if (!root) {
    return null;
  }

  function visit(node) {
    for (const child of node.children) {
      const parent = node.panel;
      const panel = child.panel;

      switch (child.foldSide) {
        case "LEFT":
          child.hingeStart = {
            x: parent.x,
            y: Math.max(parent.y, panel.y),
          };

          child.hingeEnd = {
            x: parent.x,
            y: Math.min(
              parent.y + parent.height,
              panel.y + panel.height
            ),
          };
          break;

        case "RIGHT":
          child.hingeStart = {
            x: parent.x + parent.width,
            y: Math.max(parent.y, panel.y),
          };

          child.hingeEnd = {
            x: parent.x + parent.width,
            y: Math.min(
              parent.y + parent.height,
              panel.y + panel.height
            ),
          };
          break;

        case "TOP":
          child.hingeStart = {
            x: Math.max(parent.x, panel.x),
            y: parent.y,
          };

          child.hingeEnd = {
            x: Math.min(
              parent.x + parent.width,
              panel.x + panel.width
            ),
            y: parent.y,
          };
          break;

        case "BOTTOM":
          child.hingeStart = {
            x: Math.max(parent.x, panel.x),
            y: parent.y + parent.height,
          };

          child.hingeEnd = {
            x: Math.min(
              parent.x + parent.width,
              panel.x + panel.width
            ),
            y: parent.y + parent.height,
          };
          break;

        default:
          child.hingeStart = null;
          child.hingeEnd = null;
      }

      console.log(
        `Hinge ${node.id} -> ${child.id}`,
        child.foldSide,
        child.hingeStart,
        child.hingeEnd
      );

      visit(child);
    }
  }

  visit(root);

  return root;
}