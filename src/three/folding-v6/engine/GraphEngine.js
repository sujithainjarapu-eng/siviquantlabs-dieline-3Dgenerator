import { buildGraph } from "./GraphBuilder";
import { selectRoot } from "./RootSelector";
import { buildBFSTree } from "./BFSTree";
import { buildHinges } from "./HingeBuilder";
import { buildTransforms } from "./TransformBuilder";

export function buildGraphTree(
  panels = [],
  foldProgress = 0
) {
  // Build graph
  const nodes = buildGraph(panels);

  // Select root
  const root = selectRoot(nodes);

  if (!root) {
    return null;
  }

  // Build BFS hierarchy
  buildBFSTree(root);

  // Build hinge information
  buildHinges(root);

  // Build transforms
  buildTransforms(root, foldProgress);

  return root;
}