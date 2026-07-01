export default function BoxDimensions({ svgData }) {
  return (
    <div className="sidebar-card">
      <h3>Box Dimensions</h3>

      {!svgData ? (
        <>
          <p>Width : --</p>
          <p>Height : --</p>
          <p>Depth : --</p>
        </>
      ) : (
        <>
          <p>SVG Width : {svgData.width}px</p>

          <p>SVG Height : {svgData.height}px</p>

          <p>Panels : {svgData.panels.length}</p>
        </>
      )}
    </div>
  );
}