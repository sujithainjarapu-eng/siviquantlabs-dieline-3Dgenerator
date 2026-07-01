import FoldPanel from "./FoldPanel";

export default function PivotGroup({
  node,
  material,
}) {
  if (!node) {
    return null;
  }

  const {
    position,
    hinge,
    rotation,
  } = node.transform;

  return (
    <group position={position}>
      {/* Move pivot to hinge */}
      <group position={hinge}>
        {/* Rotate around hinge */}
        <group rotation={rotation}>
          {/* Move back from hinge */}
          <group
            position={[
              -hinge[0],
              -hinge[1],
              -hinge[2],
            ]}
          >
            <FoldPanel
              panel={node.panel}
              material={material}
            />

            {node.children.map((child) => (
              <PivotGroup
                key={child.id}
                node={child}
                material={material}
              />
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}