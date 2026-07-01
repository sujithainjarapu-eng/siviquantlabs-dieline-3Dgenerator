import GraphPanel from "./GraphPanel";

export default function GraphNode({
  node,
  material,
}) {
  return (
    <group
      position={node.localPosition || [0, 0, 0]}
      rotation={node.rotation || [0, 0, 0]}
    >
      <GraphPanel
        panel={node.panel}
        material={material}
      />

      {(node.children || []).map((child) => (
        <GraphNode
          key={child.id}
          node={child}
          material={material}
        />
      ))}
    </group>
  );
}