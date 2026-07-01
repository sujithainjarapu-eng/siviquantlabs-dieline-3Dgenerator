import { useMemo } from "react";
import * as THREE from "three";
import { SCALE } from "../constants";

export default function FoldPanel({
  panel,
  material,
}) {
  const width = panel.width * SCALE;
  const height = panel.height * SCALE;

  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(
      width,
      height
    );
  }, [width, height]);

  return (
    <mesh
      geometry={geometry}
      material={material}
      rotation={[-Math.PI / 2, 0, 0]}
      castShadow
      receiveShadow
    />
  );
}