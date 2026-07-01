import { useEffect, useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DielineViewer from "./components/DielineViewer";
import ThreeDViewer from "./components/ThreeDViewer";

import "./styles/App.css";

export default function App() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [svgData, setSvgData] = useState(null);

  const [foldProgress, setFoldProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // ===========================
  // Auto Animation
  // ===========================

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setFoldProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }

        return prev + 1;
      });
    }, 25);

    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="app">
      <Header />

      <div className="main-container">
        <Sidebar
          uploadedFile={uploadedFile}
          setUploadedFile={setUploadedFile}
          previewUrl={previewUrl}
          setPreviewUrl={setPreviewUrl}
          svgData={svgData}
          setSvgData={setSvgData}
        />

        <main className="dashboard">

          {/* ========================= */}
          {/* TOP SECTION */}
          {/* ========================= */}

          <div className="top-section">

            {/* 2D VIEW */}

            <section className="card">

              <div className="card-header">

                <div>
                  <h2>Dieline (2D)</h2>
                  <p>Upload and inspect packaging layout</p>
                </div>

                <div className="toolbar">
                  <button>＋</button>
                  <button>－</button>
                  <button>⛶</button>
                  <button>⬇</button>
                </div>

              </div>

              <DielineViewer
                previewUrl={previewUrl}
              />

            </section>

            {/* 3D VIEW */}

            <section className="card">

              <div className="card-header">

                <div>
                  <h2>3D Model</h2>
                  <p>Interactive Three.js Viewer</p>
                </div>

                <div className="toolbar">
                  <button>🏠</button>
                  <button
                    onClick={() =>
                      setFoldProgress(0)
                    }
                  >
                    ↺
                  </button>
                  <button>🧊</button>
                </div>

              </div>

              <div
                style={{
                  width: "100%",
                  height: "500px",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <ThreeDViewer
                  svgData={svgData}
                  foldProgress={foldProgress}
                />
              </div>

            </section>

          </div>

          {/* ========================= */}
          {/* ANIMATION */}
          {/* ========================= */}

          <section className="animation-card">

            <h2>Folding Animation</h2>

            <div className="animation-buttons">

              <button
                onClick={() =>
                  setIsPlaying(true)
                }
              >
                ▶ Play
              </button>

              <button
                onClick={() =>
                  setIsPlaying(false)
                }
              >
                ⏸ Pause
              </button>

              <button
                onClick={() => {
                  setFoldProgress(0);
                  setIsPlaying(false);
                }}
              >
                ⟳ Reset
              </button>

            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={foldProgress}
              onChange={(e) =>
                setFoldProgress(
                  Number(e.target.value)
                )
              }
            />

            <div className="labels">
              <span>Flat</span>
              <span>Start</span>
              <span>Half</span>
              <span>Almost</span>
              <span>Complete</span>
            </div>

            <div
              style={{
                marginTop: 15,
                color: "#7ea7ff",
                fontWeight: 600,
              }}
            >
              Fold Progress : {foldProgress}%
            </div>

          </section>

        </main>
      </div>
    </div>
  );
}