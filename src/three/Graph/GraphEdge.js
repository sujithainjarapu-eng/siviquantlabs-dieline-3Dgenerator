export default class GraphEdge {
  constructor(
    from,
    to,
    side,
    start,
    end
  ) {
    this.from = from;
    this.to = to;

    this.side = side;

    this.start = start;
    this.end = end;

    this.length = Math.sqrt(
      Math.pow(end.x - start.x, 2) +
      Math.pow(end.y - start.y, 2)
    );
  }

  get isVertical() {
    return (
      this.side === "LEFT" ||
      this.side === "RIGHT"
    );
  }

  get isHorizontal() {
    return (
      this.side === "TOP" ||
      this.side === "BOTTOM"
    );
  }

  toString() {
    return `${this.from.id} -> ${this.to.id} (${this.side})`;
  }
}