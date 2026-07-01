import { useMemo } from "react";
import * as THREE from "three";

const SCALE = 0.01;

export default function GraphPanel({
  panel,
  material,
}) {
  const width = panel.width * SCALE;
  const height = panel.height * SCALE;

  const geometry = useMemo(
    () => new THREE.PlaneGeometry(width, height),
    [width, height]
  );

  const edgeGeometry = useMemo(
    () => new THREE.EdgesGeometry(geometry),
    [geometry]
  );

  const edgeMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#0044ff",
      }),
    []
  );

  return (
    <group>
      <mesh
        geometry={geometry}
        material={material}
        rotation={[-Math.PI / 2, 0, 0]}
        castShadow
        receiveShadow
      />

      <lineSegments
        geometry={edgeGeometry}
        material={edgeMaterial}
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </group>
  );
}