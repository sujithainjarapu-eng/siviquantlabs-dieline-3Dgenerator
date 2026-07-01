import { parseGeometry } from "./geometryParser";

export function parseSVG(svgText) {
  const parser = new DOMParser();

  const document = parser.parseFromString(
    svgText,
    "image/svg+xml"
  );

  const svg = document.querySelector("svg");

  if (!svg) {
    throw new Error("Invalid SVG");
  }

  // ==========================================
  // Parse Geometry
  // ==========================================

  const geometry = parseGeometry(svg);

  // ==========================================
  // SVG Dimensions
  // ==========================================

  const width =
    Number(svg.getAttribute("width")) ||
    svg.viewBox.baseVal.width ||
    0;

  const height =
    Number(svg.getAttribute("height")) ||
    svg.viewBox.baseVal.height ||
    0;

  const viewBox =
    svg.getAttribute("viewBox") || "";

  // ==========================================
  // Return Parsed SVG
  // ==========================================

  return {
    svg,
    width,
    height,
    viewBox,

    // Geometry
    geometry: geometry?.geometry || null,

    // Panels
    panels: geometry?.panels || [],

    // Fold lines
    foldLines: geometry?.foldLines || [],

    // Box recognition
    box: geometry?.box || null,
  };
}