import RfpDetail from "./pages/RfpDetail";
import { useEffect, useState } from "react";

function App() {
  // ---------- STATES ----------
  const [rfps, setRfps] = useState([]);
  const [selectedRfp, setSelectedRfp] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [aiResult, setAiResult] = useState(null);

  // ---------- FETCH ALL RFPs ----------
  useEffect(() => {
    fetch("http://localhost:5000/api/rfps")
      .then((res) => res.json())
      .then((data) => setRfps(data.rfps || []))
      .catch((err) => console.error("Failed to fetch RFPs", err));
  }, []);

  // ---------- VIEW SINGLE RFP ----------
  // View single RFP
async function viewRfp(id) {
  try {
    const res = await fetch(
      "http://localhost:5000/api/rfps/" + id
    );
    const data = await res.json();
    setSelectedRfp(data);
    setShowViewModal(true);
  } catch (err) {
    console.error(err);
  }
}

  // ---------- GENERATE AI RFP ----------
  const generateAiRfp = async () => {
    if (!prompt.trim()) {
      alert("Enter prompt");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/ai/generate-rfp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      setAiResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  // ---------- UI ----------
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      {/* HEADER */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <h1>RFP Dashboard</h1>
        <button
          style={{
            padding: "10px 16px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={() => setShowAiModal(true)}
        >
          + Create RFP
        </button>
      </div>

      {/* RFP LIST */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "30px" }}>
        {rfps.map((rfp) => (
          <div
            key={rfp._id}
            style={{
              width: "260px",
              padding: "16px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "#fafafa",
            }}
          >
            <h3>{rfp.title}</h3>
            <p style={{ color: "#666" }}>No description provided</p>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span
                style={{
                  background: "#d1fae5",
                  color: "#065f46",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              >
                OPEN
              </span>

              <button
                onClick={() => viewRfp(rfp._id)}
                style={{
                  padding: "6px 12px",
                  border: "1px solid #2563eb",
                  color: "#2563eb",
                  background: "white",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* VIEW RFP MODAL */}
      {showViewModal && selectedRfp && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h2>{selectedRfp.title}</h2>
            <p><b>Timeline:</b> {selectedRfp.timeline}</p>
            <p><b>Budget:</b> {selectedRfp.budget}</p>

            <button onClick={() => setShowViewModal(false)}>Close</button>
          </div>
        </div>
      )}

      {/* AI RFP MODAL */}
      {showAiModal && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h2>Create AI RFP</h2>

            <textarea
              rows="4"
              style={{ width: "100%" }}
              placeholder="Describe your RFP requirement..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <div style={{ marginTop: "10px" }}>
              <button onClick={generateAiRfp}>Generate with AI</button>
              <button onClick={() => setShowAiModal(false)} style={{ marginLeft: "10px" }}>
                Close
              </button>
            </div>

            {aiResult && (
              <div style={{ marginTop: "20px" }}>
                <h3>{aiResult.title}</h3>
                <p>{aiResult.description}</p>
                <p><b>Timeline:</b> {aiResult.timeline}</p>
                <p><b>Budget:</b> {aiResult.budget}</p>

                <ul>
                  {aiResult.scope?.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- STYLES ---------- */
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  background: "#fff",
  padding: "20px",
  width: "420px",
  borderRadius: "10px",
};

export default App;