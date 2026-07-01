import { MAX_FOLD_ANGLE } from "./constants";

export function foldAngle(progress) {
  const p = Math.max(0, Math.min(100, progress));

  return (p / 100) * MAX_FOLD_ANGLE;
}

export function rotationFromSide(side, angle) {
  switch (side) {
    case "LEFT":
      return [0, 0, angle];

    case "RIGHT":
      return [0, 0, -angle];

    case "TOP":
      return [-angle, 0, 0];

    case "BOTTOM":
      return [angle, 0, 0];

    default:
      return [0, 0, 0];
  }
}