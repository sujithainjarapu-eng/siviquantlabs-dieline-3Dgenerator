export function classifyPanels(panels) {
  if (!panels || panels.length === 0) {
    return [];
  }

  // Clone panels so we don't mutate original data
  const sorted = [...panels].sort((a, b) => {
    if (a.y !== b.y) {
      return a.y - b.y;
    }
    return a.x - b.x;
  });

  return sorted.map((panel, index) => ({
    ...panel,
    index,
    role: "UNKNOWN",
  }));
}