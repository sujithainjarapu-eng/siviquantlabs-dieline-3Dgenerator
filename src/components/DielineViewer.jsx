import React from "react";

export default function DielineViewer({ previewUrl }) {
  return (
    <div className="placeholder">
      {!previewUrl ? (
        <div
          style={{
            textAlign: "center",
            color: "#91a2bb",
          }}
        >
          <div style={{ fontSize: "60px" }}>📄</div>

          <h3>No Dieline Uploaded</h3>

          <p>Upload an SVG to preview it here.</p>
        </div>
      ) : (
        <img
          src={previewUrl}
          alt="Dieline Preview"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      )}
    </div>
  );
}