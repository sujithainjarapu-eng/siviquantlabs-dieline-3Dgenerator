export function detectPanels(geometry) {
  let panels = [];

  // ==========================================
  // RECTANGLES
  // ==========================================

  geometry.rects.forEach((rect) => {
    panels.push({
      type: "rect",

      x: Number(rect.getAttribute("x")) || 0,

      y: Number(rect.getAttribute("y")) || 0,

      width:
        Number(rect.getAttribute("width")) || 0,

      height:
        Number(rect.getAttribute("height")) || 0,

      rotation: 0,

      parent: null,

      children: [],
    });
  });

  // ==========================================
  // Sort Panels
  // ==========================================

  panels.sort((a, b) => {

    if (Math.abs(a.y - b.y) > 2) {
      return a.y - b.y;
    }

    return a.x - b.x;

  });

  // ==========================================
  // Assign IDs
  // ==========================================

  panels = panels.map((panel, index) => ({
    ...panel,
    id: index,
  }));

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

  return panels;
}