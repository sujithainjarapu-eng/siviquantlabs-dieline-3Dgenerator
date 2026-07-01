import { classifyPanels } from "./PanelClassifier";

export function recognizeBox(panels) {
  const classified = classifyPanels(panels);

  if (classified.length < 6) {
    return {
      type: "UNKNOWN",
      panels: classified,
    };
  }

  // NOTE:
  // This is a first-pass implementation for a simple
  // straight tuck end (STE) style layout.
  // We'll replace this later with topology-based recognition.

  classified[0].role = "TOP";
  classified[1].role = "LEFT";
  classified[2].role = "FRONT";
  classified[3].role = "RIGHT";
  classified[4].role = "BACK";
  classified[5].role = "BOTTOM";

  return {
    type: "STE",
    panels: classified,
  };
}