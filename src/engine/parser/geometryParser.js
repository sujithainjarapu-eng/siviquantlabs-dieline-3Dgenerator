import { detectPanels } from "./panelDetector";
import { detectFoldLines } from "./foldDetector";
import { recognizeBox } from "./recognition/BoxRecognizer";

export function parseGeometry(svg) {
  if (!svg) {
    return null;
  }

  // ==========================================
  // Collect SVG Elements
  // ==========================================

  const geometry = {
    rects: [...svg.querySelectorAll("rect")],
    paths: [...svg.querySelectorAll("path")],
    polygons: [...svg.querySelectorAll("polygon")],
    polylines: [...svg.querySelectorAll("polyline")],
    lines: [...svg.querySelectorAll("line")],
  };

  // ==========================================
  // Detect Panels
  // ==========================================

  const panels = detectPanels(geometry);

  // ==========================================
  // Detect Fold Lines
  // ==========================================

  const foldLines = detectFoldLines(geometry);

  // ==========================================
  // Recognize Box
  // ==========================================

  const box = recognizeBox(panels);

  console.log("========== PANELS ==========");
  console.table(
    panels.map((p) => ({
      id: p.id,
      x: p.x,
      y: p.y,
      width: p.width,
      height: p.height,
    }))
  );

  return {
    geometry,
    panels,
    foldLines,
    box,
  };
}