import { buildGraph } from "./GraphBuilder.js";
import { selectRoot } from "./RootSelector.js";
import { buildBFSTree } from "./BFSTree.js";
import { buildHinges } from "./HingeBuilder.js";
import { buildTransforms } from "./TransformBuilder.js";

export function buildGraphTree(
  panels = [],
  foldProgress = 0
) {
  const graph = buildGraph(panels);

  const root = selectRoot(graph);

  if (!root) {
    return null;
  }

  buildBFSTree(root);

  buildHinges(root);

  buildTransforms(root, foldProgress);

  return root;
}