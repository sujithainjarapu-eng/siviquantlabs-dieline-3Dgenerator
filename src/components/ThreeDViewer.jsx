import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Grid,
  GizmoHelper,
  GizmoViewport,
} from "@react-three/drei";

import FoldingSceneV6 from "../three/folding-v6/renderer/FoldingScene";

export default function ThreeDViewer({
  svgData,
  foldProgress = 0,
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#111827",
      }}
    >
      <Canvas
        shadows
        camera={{
          position: [8, 8, 8],
          fov: 45,
          near: 0.1,
          far: 1000,
        }}
      >
        {/* Lights */}
        <ambientLight intensity={1.3} />

        <directionalLight
          position={[10, 12, 10]}
          intensity={2}
          castShadow
        />

        <directionalLight
          position={[-10, 10, -10]}
          intensity={1}
        />

        {/* Grid */}
        <Grid
          args={[20, 20]}
          cellSize={1}
          sectionSize={5}
          fadeDistance={40}
          infiniteGrid
        />

        {/* Folding V6 */}
        <FoldingSceneV6
         panels={svgData?.panels ?? []}
         foldProgress={foldProgress}
        />

        {/* Camera Controls */}
        <OrbitControls
          makeDefault
          target={[0, 0, 0]}
          enableRotate
          enableZoom
          enablePan
        />

        {/* Axis Gizmo */}
        <GizmoHelper
          alignment="bottom-right"
          margin={[80, 80]}
        >
          <GizmoViewport />
        </GizmoHelper>
      </Canvas>
    </div>
  );
}