import { createPanelMesh } from "./PanelFactory";

export function generateMeshes(panels) {

  if (!panels) return [];

  return panels.map((panel) =>
    createPanelMesh(panel)
  );

}