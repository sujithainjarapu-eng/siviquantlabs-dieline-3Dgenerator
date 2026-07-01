import * as THREE from "three";

const SCALE = 0.01;

export function createPanelMesh(panel) {

  const geometry = new THREE.PlaneGeometry(
    panel.width * SCALE,
    panel.height * SCALE
  );

  const material = new THREE.MeshStandardMaterial({
    color: "#4F7BFF",
    side: THREE.DoubleSide,
    metalness: 0.15,
    roughness: 0.6,
  });

  const mesh = new THREE.Mesh(
    geometry,
    material
  );

  mesh.position.set(
    (panel.x + panel.width / 2) * SCALE,
    -(panel.y + panel.height / 2) * SCALE,
    0
  );

  mesh.castShadow = true;
  mesh.receiveShadow = true;

  mesh.userData = panel;

  return mesh;
}