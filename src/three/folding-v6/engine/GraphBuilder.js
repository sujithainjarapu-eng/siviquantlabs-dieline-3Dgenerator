import GraphNode from "../models/GraphNode";
import GraphEdge from "../models/GraphEdge";

export function buildGraph(panels = []) {
  // Create graph nodes
  const nodes = panels.map((panel) => new GraphNode(panel));

  // Compare every panel with every other panel
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i].panel;
      const b = nodes[j].panel;

      const side = touchingSide(a, b);

      if (!side) continue;

      // Create edge A → B
      const edgeAB = new GraphEdge(nodes[i], nodes[j], side);
      nodes[i].addEdge(edgeAB);

      // Create reverse edge B → A
      const reverse = reverseSide(side);
      const edgeBA = new GraphEdge(nodes[j], nodes[i], reverse);
      nodes[j].addEdge(edgeBA);
    }
  }

  return nodes;
}

function touchingSide(a, b) {
  const eps = 0.001;

  // b is to the right of a
  if (
    Math.abs(a.x + a.width - b.x) < eps &&
    overlap(a.y, a.y + a.height, b.y, b.y + b.height)
  ) {
    return "RIGHT";
  }

  // b is to the left of a
  if (
    Math.abs(b.x + b.width - a.x) < eps &&
    overlap(a.y, a.y + a.height, b.y, b.y + b.height)
  ) {
    return "LEFT";
  }

  // b is below a
  if (
    Math.abs(a.y + a.height - b.y) < eps &&
    overlap(a.x, a.x + a.width, b.x, b.x + b.width)
  ) {
    return "BOTTOM";
  }

  // b is above a
  if (
    Math.abs(b.y + b.height - a.y) < eps &&
    overlap(a.x, a.x + a.width, b.x, b.x + b.width)
  ) {
    return "TOP";
  }

  return null;
}

function overlap(a1, a2, b1, b2) {
  return Math.max(a1, b1) < Math.min(a2, b2);
}

function reverseSide(side) {
  switch (side) {
    case "LEFT":
      return "RIGHT";

    case "RIGHT":
      return "LEFT";

    case "TOP":
      return "BOTTOM";

    case "BOTTOM":
      return "TOP";

    default:
      return null;
  }
}