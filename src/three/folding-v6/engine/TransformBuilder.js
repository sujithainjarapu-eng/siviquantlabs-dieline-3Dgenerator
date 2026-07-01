import { SCALE } from "../constants";
import {
  foldAngle,
  rotationFromSide,
} from "../FoldMath";

export function buildTransforms(root, progress = 0) {
  if (!root) {
    return null;
  }

  const angle = foldAngle(progress);

  function visit(node) {
    if (!node.parent) {
      node.transform = {
        position: [0, 0, 0],
        hinge: [0, 0, 0],
        rotation: [0, 0, 0],
      };
    } else {
      const parent = node.parent.panel;
      const panel = node.panel;

      // Parent center
      const parentCenterX =
        (parent.x + parent.width / 2) * SCALE;

      const parentCenterZ =
        (parent.y + parent.height / 2) * SCALE;

      // Child center
      const childCenterX =
        (panel.x + panel.width / 2) * SCALE;

      const childCenterZ =
        (panel.y + panel.height / 2) * SCALE;

      // Hinge center (world)
      const hingeWorldX =
        ((node.hingeStart.x + node.hingeEnd.x) / 2) *
        SCALE;

      const hingeWorldZ =
        ((node.hingeStart.y + node.hingeEnd.y) / 2) *
        SCALE;

      // Hinge relative to child center
      const hingeLocalX =
        hingeWorldX - childCenterX;

      const hingeLocalZ =
        hingeWorldZ - childCenterZ;

      node.transform = {
        position: [
          childCenterX - parentCenterX,
          0,
          childCenterZ - parentCenterZ,
        ],

        hinge: [
          hingeLocalX,
          0,
          hingeLocalZ,
        ],

        rotation: rotationFromSide(
          node.foldSide,
          angle
        ),
      };

      console.log(
        "Transform",
        node.id,
        node.transform
      );
    }

    node.children.forEach(visit);
  }

  visit(root);

  return root;
}