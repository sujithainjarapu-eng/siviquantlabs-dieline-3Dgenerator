export default class GraphNode {
  constructor(panel) {
    this.id = panel.id;
    this.panel = panel;

    // Graph
    this.edges = [];

    // Tree
    this.parent = null;
    this.children = [];

    // Fold
    this.foldSide = null;
    this.hingeStart = null;
    this.hingeEnd = null;

    // Transform
    this.transform = {
      position: [0, 0, 0],
      hinge: [0, 0, 0],
      rotation: [0, 0, 0],
    };
  }

  addEdge(edge) {
    this.edges.push(edge);
  }

  addChild(child) {
    child.parent = this;
    this.children.push(child);
  }
}