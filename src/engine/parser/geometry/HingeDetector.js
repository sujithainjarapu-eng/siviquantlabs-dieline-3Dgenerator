const TOLERANCE = 2;

function near(a, b) {
  return Math.abs(a - b) <= TOLERANCE;
}

function overlap(start1, end1, start2, end2) {
  return Math.max(start1, start2) <= Math.min(end1, end2);
}

function createHinge(parent, child, side, axis, start, end) {
  return {
    id: `${parent.id}-${child.id}`,
    parent: parent.id,
    child: child.id,
    side,
    axis,
    start,
    end,
    length: Math.sqrt(
      Math.pow(end.x - start.x, 2) +
      Math.pow(end.y - start.y, 2)
    ),
  };
}

export function detectHinges(hierarchy = []) {
  if (!Array.isArray(hierarchy) || hierarchy.length === 0) {
    return [];
  }

  const hinges = [];

  hierarchy.forEach((parent) => {
    if (!parent.children) return;

    parent.children.forEach((childInfo) => {
      const child = hierarchy.find(
        (panel) => panel.id === childInfo.id
      );

      if (!child) return;

      let hinge = null;

      // RIGHT
      if (
        near(parent.x + parent.width, child.x) &&
        overlap(
          parent.y,
          parent.y + parent.height,
          child.y,
          child.y + child.height
        )
      ) {
        hinge = createHinge(
          parent,
          child,
          "RIGHT",
          "Y",
          {
            x: parent.x + parent.width,
            y: Math.max(parent.y, child.y),
          },
          {
            x: parent.x + parent.width,
            y: Math.min(
              parent.y + parent.height,
              child.y + child.height
            ),
          }
        );
      }

      // LEFT
      else if (
        near(child.x + child.width, parent.x) &&
        overlap(
          parent.y,
          parent.y + parent.height,
          child.y,
          child.y + child.height
        )
      ) {
        hinge = createHinge(
          parent,
          child,
          "LEFT",
          "Y",
          {
            x: parent.x,
            y: Math.max(parent.y, child.y),
          },
          {
            x: parent.x,
            y: Math.min(
              parent.y + parent.height,
              child.y + child.height
            ),
          }
        );
      }

      // BOTTOM
      else if (
        near(parent.y + parent.height, child.y) &&
        overlap(
          parent.x,
          parent.x + parent.width,
          child.x,
          child.x + child.width
        )
      ) {
        hinge = createHinge(
          parent,
          child,
          "BOTTOM",
          "X",
          {
            x: Math.max(parent.x, child.x),
            y: parent.y + parent.height,
          },
          {
            x: Math.min(
              parent.x + parent.width,
              child.x + child.width
            ),
            y: parent.y + parent.height,
          }
        );
      }

      // TOP
      else if (
        near(child.y + child.height, parent.y) &&
        overlap(
          parent.x,
          parent.x + parent.width,
          child.x,
          child.x + child.width
        )
      ) {
        hinge = createHinge(
          parent,
          child,
          "TOP",
          "X",
          {
            x: Math.max(parent.x, child.x),
            y: parent.y,
          },
          {
            x: Math.min(
              parent.x + parent.width,
              child.x + child.width
            ),
            y: parent.y,
          }
        );
      }

      if (hinge) {
        hinges.push(hinge);
      }
    });
  });

  return hinges;
}