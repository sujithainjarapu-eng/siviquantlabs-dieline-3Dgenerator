export default class GraphEdge {
  constructor(from, to, side) {
    this.from = from;
    this.to = to;

    // LEFT | RIGHT | TOP | BOTTOM
    this.side = side;
  }
}