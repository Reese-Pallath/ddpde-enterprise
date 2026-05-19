import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Export() {
  const generatePDF = async () => {
    const report =
      document.getElementById("report");

    const canvas = await html2canvas(
      report
    );

    const imgData =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF();

    pdf.addImage(
      imgData,
      "PNG",
      10,
      10,
      180,
      120
    );

    pdf.save("DDPDE_Report.pdf");
  };

  return (
    <div className="page">
      <Sidebar />

      <div className="content">
        <Topbar title="Export Reports" />

        <div
          id="report"
          className="card"
          style={{
            padding: 30,
          }}
        >
          <h1>Product Performance Report</h1>

          <p
            style={{
              marginTop: 20,
              color: "#94a3b8",
            }}
          >
            Comprehensive analytics summary
          </p>
        </div>

        <button
          onClick={generatePDF}
          style={{
            marginTop: 20,
            background: "#3b82f6",
            border: "none",
            padding: "14px 22px",
            borderRadius: 10,
            color: "white",
          }}
        >
          Generate Report
        </button>
      </div>
    </div>
  );
}