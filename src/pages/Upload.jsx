import { useState, useRef, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Papa from "papaparse";

export default function Upload() {
  const [csvData, setCsvData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [uploaded, setUploaded] = useState(false);
  const [dragging, setDragging] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem("ddpde-csv");

    if (saved) {
      const parsed = JSON.parse(saved);

      setCsvData(parsed);
      setColumns(Object.keys(parsed[0] || {}));
      setUploaded(true);
    }
  }, []);

  const processFile = (file) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete: (results) => {
        setCsvData(results.data);

        setColumns(
          Object.keys(results.data[0] || {})
        );

        setUploaded(true);

        localStorage.setItem(
          "ddpde-csv",
          JSON.stringify(results.data)
        );
      },
    });
  };

  return (
    <div className="page">
      <Sidebar />

      <div className="content">
        <Topbar title="Upload Dataset" />

        <div className="grid grid-2">
          <div
            className="card"
            style={{
              padding: 40,
              textAlign: "center",
              border: dragging
                ? "2px dashed #3b82f6"
                : "2px dashed rgba(255,255,255,0.1)",
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() =>
              setDragging(false)
            }
            onDrop={(e) => {
              e.preventDefault();

              const file =
                e.dataTransfer.files[0];

              processFile(file);

              setDragging(false);
            }}
          >
            <h2>Upload CSV Dataset</h2>

            <p
              style={{
                color: "#94a3b8",
                marginTop: 10,
              }}
            >
              Drag & drop your CSV file
            </p>

            <input
              type="file"
              accept=".csv"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={(e) =>
                processFile(
                  e.target.files[0]
                )
              }
            />

            <button
              onClick={() =>
                fileInputRef.current.click()
              }
              style={{
                marginTop: 20,
                padding: "14px 22px",
                background: "#3b82f6",
                border: "none",
                borderRadius: 10,
                color: "white",
              }}
            >
              Upload Dataset
            </button>
          </div>

          <div
            className="card"
            style={{ padding: 30 }}
          >
            <h3>Upload Status</h3>

            {uploaded ? (
              <>
                <h1
                  style={{
                    color: "#22c55e",
                    marginTop: 20,
                  }}
                >
                  Upload Complete
                </h1>

                <p
                  style={{
                    color: "#94a3b8",
                    marginTop: 10,
                  }}
                >
                  Dataset validated successfully
                </p>
              </>
            ) : (
              <p
                style={{
                  marginTop: 20,
                  color: "#94a3b8",
                }}
              >
                No dataset uploaded
              </p>
            )}
          </div>
        </div>

        {uploaded && (
          <div
            className="card"
            style={{
              marginTop: 20,
              padding: 20,
              overflowX: "auto",
            }}
          >
            <h2>Schema Preview</h2>

            <table
              style={{
                width: "100%",
                marginTop: 20,
              }}
            >
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col}
                      style={{
                        textAlign: "left",
                        padding: 12,
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {csvData
                  .slice(0, 5)
                  .map((row, i) => (
                    <tr key={i}>
                      {columns.map((col) => (
                        <td
                          key={col}
                          style={{
                            padding: 12,
                          }}
                        >
                          {row[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}