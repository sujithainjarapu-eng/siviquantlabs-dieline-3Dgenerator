import { useMemo } from "react";
import * as THREE from "three";

import { buildGraphTree } from "../engine/GraphEngine";
import PivotGroup from "./PivotGroup";

export default function FoldingScene({
  panels = [],
  foldProgress = 0,
}) {
  const root = useMemo(() => {
    if (!panels.length) {
      return null;
    }

    return buildGraphTree(
      panels,
      foldProgress
    );
  }, [panels, foldProgress]);

  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#4F8CFF",
      side: THREE.DoubleSide,
      roughness: 0.5,
      metalness: 0.1,
    });
  }, []);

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