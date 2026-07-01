import { useMemo } from "react";
import * as THREE from "three";

import PivotGroup from "./PivotGroup";
import { buildGraphTree } from "./GraphEngine";

export default function GraphScene({
  panels = [],
  foldProgress = 0,
}) {
  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#ffffff",
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.1,
    });
  }, []);

  const root = useMemo(() => {
    return buildGraphTree(
      panels,
      foldProgress
    );
  }, [panels, foldProgress]);

  if (!root) {
    return null;
  }

  return (
    <PivotGroup
      node={root}
      material={material}
    />
  );
}