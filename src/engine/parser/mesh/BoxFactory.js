import * as THREE from "three";

import { generateMeshes } from "./MeshGenerator";
import { createPivot } from "../animation/PivotBuilder";

export function createBox(panels) {
  const group = new THREE.Group();

  const meshes = generateMeshes(panels);

  meshes.forEach((mesh, index) => {
    const panel = panels[index];

    const pivot = createPivot(mesh, panel);

    group.add(pivot);
  });

  return group;
}