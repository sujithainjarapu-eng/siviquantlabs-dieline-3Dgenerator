import UploadPanel from "./UploadPanel";
import DetectionSummary from "./DetectionSummary";
import DisplayOptions from "./DisplayOptions";
import BoxDimensions from "./BoxDimensions";

import "../styles/Sidebar.css";

export default function Sidebar({
  uploadedFile,
  setUploadedFile,
  previewUrl,
  setPreviewUrl,
  svgData,
  setSvgData,
}) {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="logo-section">
        <div className="logo">📦</div>

        <div>
          <h2>Dieline3D</h2>
          <p>Engineering Suite</p>
        </div>
      </div>

      {/* Upload */}
      <UploadPanel
        uploadedFile={uploadedFile}
        setUploadedFile={setUploadedFile}
        previewUrl={previewUrl}
        setPreviewUrl={setPreviewUrl}
        svgData={svgData}
        setSvgData={setSvgData}
      />

      {/* Detection Summary */}
      <DetectionSummary
        svgData={svgData}
      />

      {/* Display Options */}
      <DisplayOptions />

      {/* Dimensions */}
      <BoxDimensions
        svgData={svgData}
      />

      {/* Version */}
      <div className="version-card">
        <h4>Application</h4>

        <p>Version 1.0.0</p>

        <small>React + Three.js</small>
      </div>
    </aside>
  );
}