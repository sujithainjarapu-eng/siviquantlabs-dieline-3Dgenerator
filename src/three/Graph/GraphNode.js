import * as THREE from "three";

export default class GraphNode {
  constructor(panel) {
    // ============================
    // Panel
    // ============================

    this.panel = panel;
    this.id = panel.id;

    // ============================
    // Graph
    // ============================

    this.edges = [];

    // ============================
    // Tree
    // ============================

    this.parent = null;
    this.children = [];

    // ============================
    // BFS
    // ============================

    this.visited = false;
    this.depth = 0;

    // ============================
    // Fold Information
    // ============================

    this.foldSide = null;
    this.hingeStart = null;
    this.hingeEnd = null;

    // ============================
    // Legacy Transform
    // (keep existing renderer working)
    // ============================

    this.localPosition = [0, 0, 0];
    this.rotation = [0, 0, 0];

    this.worldPosition = [0, 0, 0];
    this.worldRotation = [0, 0, 0];

    // ============================
    // Renderer V2
    // ============================

    this.transform = null;

    this.localMatrix = new THREE.Matrix4();
    this.worldMatrix = new THREE.Matrix4();

    this.translationMatrix = new THREE.Matrix4();
    this.rotationMatrix = new THREE.Matrix4();
    this.hingeMatrix = new THREE.Matrix4();

    // Cached vectors

    this.localCenter = new THREE.Vector3();
    this.worldCenter = new THREE.Vector3();

    // Fold angle

    this.foldAngle = 0;
  }

  // ======================================

  addEdge(edge) {
    this.edges.push(edge);
  }

  // ======================================

  addChild(child) {
    if (!this.children.includes(child)) {
      child.parent = this;
      this.children.push(child);
    }
  }

  // ======================================

  removeChildren() {
    this.children = [];
  }

  // ======================================

  reset() {
    this.parent = null;

    this.children = [];

    this.visited = false;

    this.depth = 0;

    this.foldSide = null;

    this.hingeStart = null;
    this.hingeEnd = null;

    this.localPosition = [0, 0, 0];
    this.rotation = [0, 0, 0];

    this.worldPosition = [0, 0, 0];
    this.worldRotation = [0, 0, 0];

    this.transform = null;

    this.localMatrix.identity();
    this.worldMatrix.identity();

    this.translationMatrix.identity();
    this.rotationMatrix.identity();
    this.hingeMatrix.identity();

    this.localCenter.set(0, 0, 0);
    this.worldCenter.set(0, 0, 0);

    this.foldAngle = 0;
  }

  // ======================================

  get centerX() {
    return this.panel.x + this.panel.width / 2;
  }

  get centerY() {
    return this.panel.y + this.panel.height / 2;
  }

  get width() {
    return this.panel.width;
  }

  get height() {
    return this.panel.height;
  }

  toString() {
    return `GraphNode(${this.id})`;
  }
}