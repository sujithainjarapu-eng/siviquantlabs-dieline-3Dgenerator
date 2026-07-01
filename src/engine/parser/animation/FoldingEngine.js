export function foldBox(group, progress = 0) {
  if (!group) {
    return;
  }

  // Clamp progress
  progress = Math.max(0, Math.min(100, progress));

  // 0° → 90°
  const angle = (progress / 100) * (Math.PI / 2);

  function animatePivot(pivot) {
    if (!pivot) return;

    const panel = pivot.userData || {};

    // Reset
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

    // Animate child pivots recursively
    pivot.children.forEach((child) => {
      if (child.type === "Group") {
        animatePivot(child);
      }
    });
  }

  group.children.forEach((pivot) => {
    animatePivot(pivot);
  });
}