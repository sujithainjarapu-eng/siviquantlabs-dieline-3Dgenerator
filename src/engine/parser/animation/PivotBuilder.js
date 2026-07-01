import * as THREE from "three";

const SCALE = 0.01;

export function createPivotGroups(hierarchy = [], hinges = []) {
  const pivotMap = new Map();

  // ==========================================
  // Create one pivot per panel
  // ==========================================

  hierarchy.forEach((panel) => {
    const pivot = new THREE.Group();

    pivot.name = `Pivot-${panel.id}`;
    pivot.userData = panel;

    pivotMap.set(panel.id, pivot);
  });

  // ==========================================
  // Position every pivot
  // ==========================================

  hierarchy.forEach((panel) => {
    const pivot = pivotMap.get(panel.id);

    if (!pivot) return;

    const hinge = hinges.find(
      (h) => h.child === panel.id
    );

    if (!hinge) {
      // Root panel
      pivot.position.set(
        (panel.x + panel.width / 2) * SCALE,
        -(panel.y + panel.height / 2) * SCALE,
        0
      );

      return;
    }

    panel.foldAxis = hinge.side.toLowerCase();

    pivot.position.set(
      hinge.start.x * SCALE,
      -hinge.start.y * SCALE,
      0
    );
  });

  // ==========================================
  // Build hierarchy
  // ==========================================

  hierarchy.forEach((panel) => {
    if (panel.parent == null) return;

    const parent = pivotMap.get(panel.parent);
    const child = pivotMap.get(panel.id);

    if (!parent || !child) return;

    // Convert child world position to parent local space
    child.position.sub(parent.position);

    parent.add(child);
  });

  // ==========================================
  // Return root pivots
  // ==========================================

  return hierarchy
    .filter((panel) => panel.parent == null)
    .map((panel) => pivotMap.get(panel.id));
}