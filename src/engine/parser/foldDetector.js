export function detectFoldLines(geometry) {
  const foldLines = [];

  if (!geometry || !geometry.lines) {
    return foldLines;
  }

  geometry.lines.forEach((line, index) => {
    const x1 = Number(line.getAttribute("x1")) || 0;
    const y1 = Number(line.getAttribute("y1")) || 0;
    const x2 = Number(line.getAttribute("x2")) || 0;
    const y2 = Number(line.getAttribute("y2")) || 0;

    const dx = x2 - x1;
    const dy = y2 - y1;

    let orientation = "diagonal";

    if (Math.abs(dx) < 2) {
      orientation = "vertical";
    } else if (Math.abs(dy) < 2) {
      orientation = "horizontal";
    }

    foldLines.push({
      id: index,

      x1,
      y1,
      x2,
      y2,

      length: Math.sqrt(dx * dx + dy * dy),

      angle: Math.atan2(dy, dx),

      orientation,

      centerX: (x1 + x2) / 2,
      centerY: (y1 + y2) / 2,
    });
  });

  return foldLines;
}