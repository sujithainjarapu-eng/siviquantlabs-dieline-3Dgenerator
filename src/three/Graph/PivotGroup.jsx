import GraphPanel from "./GraphPanel";

const SCALE = 0.01;

export default function PivotGroup({
  node,
  material,
}) {
  if (!node) return null;

  const p = node.panel;

  let panelOffset = [0, 0, 0];

  switch (node.foldSide) {
    case "RIGHT":
      panelOffset = [p.width * SCALE / 2, 0, 0];
      break;

    case "LEFT":
      panelOffset = [-p.width * SCALE / 2, 0, 0];
      break;

    case "TOP":
      panelOffset = [0, 0, -p.height * SCALE / 2];
      break;

    case "BOTTOM":
      panelOffset = [0, 0, p.height * SCALE / 2];
      break;

    default:
      panelOffset = [0, 0, 0];
  }

  return (
    <group
      position={node.localPosition}
      rotation={node.rotation}
    >
      <GraphPanel
        panel={p}
        material={material}
        offset={panelOffset}
      />

      {(node.children || []).map((child) => (
        <PivotGroup
          key={child.id}
          node={child}
          material={material}
        />
      ))}
    </group>
  );
}