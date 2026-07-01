import GraphNode from "./GraphNode.js";
import GraphEdge from "./GraphEdge.js";

const TOLERANCE = 2;

function near(a, b) {
  return Math.abs(a - b) <= TOLERANCE;
}

function overlap(a1, a2, b1, b2) {
  return Math.max(a1, b1) <= Math.min(a2, b2);
}

function addEdge(from, to, side, start, end) {
  from.addEdge(
    new GraphEdge(
      from,
      to,
      side,
      start,
      end
    )
  );
}

export function buildGraph(panels = []) {
  if (!Array.isArray(panels) || panels.length === 0) {
    return [];
  }

  // ==========================================
  // Sort panels for deterministic graph
  // ==========================================

  const sortedPanels = [...panels].sort((a, b) => {
    if (Math.abs(a.y - b.y) > TOLERANCE) {
      return a.y - b.y;
    }

    return a.x - b.x;
  });

  // ==========================================
  // Create Graph Nodes
  // ==========================================

  const nodes = sortedPanels.map(
    (panel) => new GraphNode(panel)
  );

  const nodeMap = new Map();

  nodes.forEach((node) => {
    nodeMap.set(node.id, node);
  });

  // ==========================================
  // Detect adjacency
  // ==========================================

  for (let i = 0; i < sortedPanels.length; i++) {
    for (let j = i + 1; j < sortedPanels.length; j++) {

      const A = sortedPanels[i];
      const B = sortedPanels[j];

      const nodeA = nodeMap.get(A.id);
      const nodeB = nodeMap.get(B.id);

      // ---------------- RIGHT ----------------

      if (
        near(A.x + A.width, B.x) &&
        overlap(
          A.y,
          A.y + A.height,
          B.y,
          B.y + B.height
        )
      ) {
        const start = {
          x: B.x,
          y: Math.max(A.y, B.y),
        };

        const end = {
          x: B.x,
          y: Math.min(
            A.y + A.height,
            B.y + B.height
          ),
        };

        addEdge(nodeA, nodeB, "RIGHT", start, end);
        addEdge(nodeB, nodeA, "LEFT", start, end);

        continue;
      }

      // ---------------- LEFT ----------------

      if (
        near(B.x + B.width, A.x) &&
        overlap(
          A.y,
          A.y + A.height,
          B.y,
          B.y + B.height
        )
      ) {
        const start = {
          x: A.x,
          y: Math.max(A.y, B.y),
        };

        const end = {
          x: A.x,
          y: Math.min(
            A.y + A.height,
            B.y + B.height
          ),
        };

        addEdge(nodeA, nodeB, "LEFT", start, end);
        addEdge(nodeB, nodeA, "RIGHT", start, end);

        continue;
      }

      // ---------------- BOTTOM ----------------

      if (
        near(A.y + A.height, B.y) &&
        overlap(
          A.x,
          A.x + A.width,
          B.x,
          B.x + B.width
        )
      ) {
        const start = {
          x: Math.max(A.x, B.x),
          y: B.y,
        };

        const end = {
          x: Math.min(
            A.x + A.width,
            B.x + B.width
          ),
          y: B.y,
        };

        addEdge(nodeA, nodeB, "BOTTOM", start, end);
        addEdge(nodeB, nodeA, "TOP", start, end);

        continue;
      }

      // ---------------- TOP ----------------

      if (
        near(B.y + B.height, A.y) &&
        overlap(
          A.x,
          A.x + A.width,
          B.x,
          B.x + B.width
        )
      ) {
        const start = {
          x: Math.max(A.x, B.x),
          y: A.y,
        };

        const end = {
          x: Math.min(
            A.x + A.width,
            B.x + B.width
          ),
          y: A.y,
        };

        addEdge(nodeA, nodeB, "TOP", start, end);
        addEdge(nodeB, nodeA, "BOTTOM", start, end);
      }
    }
  }

  // ==========================================
  // Debug
  // ==========================================

  console.log("========== GRAPH ==========");

  nodes.forEach((node) => {

    console.log(
      `Node ${node.id} (${node.panel.x}, ${node.panel.y})`
    );

    node.edges.forEach((edge) => {

      console.log(
        `   -> ${edge.to.id}   ${edge.side}`
      );

    });

  });

  return nodes;
}