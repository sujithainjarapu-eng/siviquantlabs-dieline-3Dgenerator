export default function DetectionSummary({ svgData }) {
  return (
    <div className="sidebar-card">
      <h3>Detection Summary</h3>

      {!svgData ? (
        <ul className="summary-list">
          <li>Panels : 0</li>
          <li>Fold Lines : 0</li>
          <li>Paths : 0</li>
          <li>Status : Waiting</li>
        </ul>
      ) : (
        <ul className="summary-list">
          <li>Panels : {svgData.panels.length}</li>

          <li>Fold Lines : {svgData.foldLines.length}</li>

          <li>Paths : {svgData.paths}</li>

          <li>SVG Width : {svgData.width}px</li>

          <li>SVG Height : {svgData.height}px</li>

          <li
            style={{
              color: "#4ade80",
              fontWeight: "bold",
            }}
          >
            Status : Parsed ✓
          </li>
        </ul>
      )}
    </div>
  );
}