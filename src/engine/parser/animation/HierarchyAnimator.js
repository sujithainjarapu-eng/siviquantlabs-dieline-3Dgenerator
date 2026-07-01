export function applyHierarchyAnimation(hierarchy, progress = 0) {
  if (!Array.isArray(hierarchy)) {
    return [];
  }

  // Clamp progress between 0 and 100
  const t = Math.max(0, Math.min(100, progress));

  // Convert to 0 → 90°
  const angle = (t / 100) * (Math.PI / 2);

  return hierarchy.map((panel) => {
    const rotation = {
      x: 0,
      y: 0,
      z: 0,
    };

    switch ((panel.foldAxis || "").toLowerCase()) {
      case "left":
        rotation.y = angle;
        break;

      case "right":
        rotation.y = -angle;
        break;

      case "top":
        rotation.x = -angle;
        break;

      case "bottom":
        rotation.x = angle;
        break;

      default:
        break;
    }

    return {
      ...panel,
      rotation,
    };
  });
}