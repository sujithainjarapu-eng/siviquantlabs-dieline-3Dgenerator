export function animatePivots(pivots, progress = 0) {
  if (!Array.isArray(pivots)) {
    return;
  }

  // Clamp progress
  const t = Math.max(0, Math.min(100, progress));

  // Convert 0–100 → 0–90°
  const angle = (t / 100) * (Math.PI / 2);

  function animatePivot(pivot) {
    if (!pivot) return;

    const panel = pivot.userData || {};

    // Reset every frame
    pivot.rotation.set(0, 0, 0);

    switch ((panel.foldAxis || "").toLowerCase()) {
      case "left":
        pivot.rotation.y = angle;
        break;

      case "right":
        pivot.rotation.y = -angle;
        break;

      case "top":
        pivot.rotation.x = -angle;
        break;

      case "bottom":
        pivot.rotation.x = angle;
        break;

      default:
        break;
    }

    // Recursively animate children
    pivot.children.forEach((child) => {
      if (child.isGroup) {
        animatePivot(child);
      }
    });
  }

  pivots.forEach((pivot) => animatePivot(pivot));
}