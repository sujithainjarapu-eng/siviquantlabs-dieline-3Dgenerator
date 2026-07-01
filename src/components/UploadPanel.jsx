import { useRef } from "react";
import { parseSVG } from "../engine/parser/svgParser";
import { parseGeometry } from "../engine/parser/geometryParser";

export default function UploadPanel({
  uploadedFile,
  setUploadedFile,
  previewUrl,
  setPreviewUrl,
  svgData,
  setSvgData,
}) {
  const fileInput = useRef(null);

  const handleBrowse = () => {
    fileInput.current.click();
  };

  const handleFile = (file) => {
    if (!file) return;

    const allowed = [
      "image/svg+xml",
      "image/png",
      "image/jpeg",
      "image/jpg",
    ];

    if (!allowed.includes(file.type)) {
      alert("Please upload SVG, PNG or JPG.");
      return;
    }

    setUploadedFile(file);

    const reader = new FileReader();

    reader.onload = (e) => {
      const result = e.target.result;

      if (file.type === "image/svg+xml") {

        setPreviewUrl(
          "data:image/svg+xml;base64," + btoa(result)
        );

        try {
          // Parse SVG
          const parsedSVG = parseSVG(result);

          // Parse Geometry
          const parsedGeometry = parseGeometry(
            parsedSVG.svg
          );

          // Merge everything
          const model = {
            ...parsedSVG,
            ...parsedGeometry,
          };

          setSvgData(model);

          console.clear();

          console.log("========== SVG ==========");
          console.log(parsedSVG);

          console.log("========== GEOMETRY ==========");
          console.log(parsedGeometry);

          console.log("========== COMPLETE MODEL ==========");
          console.log(model);

        } catch (err) {
          console.error(err);
          alert("Invalid SVG file.");
        }

      } else {

        setPreviewUrl(result);
        setSvgData(null);

      }
    };

    if (file.type === "image/svg+xml") {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  const onFileChange = (e) => {
    if (e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();

    if (e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const onDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="sidebar-card">

      <h3>Upload Dieline</h3>

      <div
        className="drop-zone"
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <p>📄 Drag & Drop</p>

        <p>or</p>

        <button
          className="upload-btn"
          onClick={handleBrowse}
        >
          Browse File
        </button>

        <input
          ref={fileInput}
          type="file"
          accept=".svg,.png,.jpg,.jpeg"
          style={{ display: "none" }}
          onChange={onFileChange}
        />
      </div>

      <div className="uploaded-file">
        {uploadedFile ? (
          <>
            <strong>{uploadedFile.name}</strong>

            <br />

            <small>
              {(uploadedFile.size / 1024).toFixed(2)} KB
            </small>

            <br />

            {svgData && (
              <small
                style={{
                  color: "#4ade80",
                  fontWeight: "bold",
                }}
              >
                ✓ SVG Parsed Successfully
              </small>
            )}
          </>
        ) : (
          <>
            <strong>No File Selected</strong>

            <br />

            <small>Supported: SVG PNG JPG</small>
          </>
        )}
      </div>

    </div>
  );
}