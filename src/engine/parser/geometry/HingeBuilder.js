const TOLERANCE = 2;

function near(a, b) {
  return Math.abs(a - b) <= TOLERANCE;
}

function overlap(start1, end1, start2, end2) {
  return Math.max(start1, start2) <= Math.min(end1, end2);
}

export function buildHinges(hierarchy = []) {
  const hinges = [];

  hierarchy.forEach((parent) => {
    parent.children.forEach((childRef) => {
      const child = hierarchy.find(
        (p) => p.id === childRef.id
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
        hinge = {
          parent: parent.id,
          child: child.id,
          side: "right",

          start: {
            x: parent.x + parent.width,
            y: Math.max(parent.y, child.y),
          },

          end: {
            x: parent.x + parent.width,
            y: Math.min(
              parent.y + parent.height,
              child.y + child.height
            ),
          },
        };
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
        hinge = {
          parent: parent.id,
          child: child.id,
          side: "left",

          start: {
            x: parent.x,
            y: Math.max(parent.y, child.y),
          },

          end: {
            x: parent.x,
            y: Math.min(
              parent.y + parent.height,
              child.y + child.height
            ),
          },
        };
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
        hinge = {
          parent: parent.id,
          child: child.id,
          side: "top",

          start: {
            x: Math.max(parent.x, child.x),
            y: parent.y,
          },

          end: {
            x: Math.min(
              parent.x + parent.width,
              child.x + child.width
            ),
            y: parent.y,
          },
        };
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
        hinge = {
          parent: parent.id,
          child: child.id,
          side: "bottom",

          start: {
            x: Math.max(parent.x, child.x),
            y: parent.y + parent.height,
          },

          end: {
            x: Math.min(
              parent.x + parent.width,
              child.x + child.width
            ),
            y: parent.y + parent.height,
          },
        };
      }

      if (hinge) {
        hinges.push(hinge);
      }
    });
  });

  return hinges;
}