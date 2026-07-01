import { SCALE } from "./constants";

export function buildTransforms(root, progress = 0) {
  if (!root) return null;

  const angle = (progress / 100) * (Math.PI / 2);

  function visit(node) {

    // -------------------------
    // Local Position
    // -------------------------

    if (!node.parent) {
      node.localPosition = [0, 0, 0];
    } else {

      const parent = node.parent.panel;
      const panel = node.panel;

      const parentCenterX =
        (parent.x + parent.width / 2) * SCALE;

      const parentCenterZ =
        (parent.y + parent.height / 2) * SCALE;

      const childCenterX =
        (panel.x + panel.width / 2) * SCALE;

      const childCenterZ =
        (panel.y + panel.height / 2) * SCALE;

      node.localPosition = [
        childCenterX - parentCenterX,
        0,
        childCenterZ - parentCenterZ,
      ];
    }

    // -------------------------
    // Rotation
    // -------------------------

    switch (node.foldSide) {

      case "RIGHT":
        node.rotation = [0, -angle, 0];
        break;

      case "LEFT":
        node.rotation = [0, angle, 0];
        break;

      case "TOP":
        node.rotation = [-angle, 0, 0];
        break;

      case "BOTTOM":
        node.rotation = [angle, 0, 0];
        break;

      default:
        node.rotation = [0, 0, 0];
    }

    node.children.forEach(visit);
  }

  visit(root);

  return root;
}