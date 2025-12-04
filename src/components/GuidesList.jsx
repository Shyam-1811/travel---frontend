// frontend/src/components/GuidesList.jsx
import React, { useEffect, useState } from "react";

export default function GuidesList({ selectedGuide, setSelectedGuide }) {
  const [guides, setGuides] = useState([]);
  useEffect(() => {
    fetch("/api/guides")
      .then(r => r.json())
      .then(g => setGuides(g || []))
      .catch(() => setGuides([]));
  }, []);

  return (
    <div className="guides-list card">
      <h3>Local Guides</h3>
      {guides.map(g => (
        <div key={g._id} style={{ display: "flex", justifyContent: "space-between", padding: 8 }}>
          <div>
            <div><strong>{g.name}</strong></div>
            <div style={{ fontSize: 13 }}>{g.language || "N/A"} • {g.experience || 0} yrs</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div>{g.phone}</div>
            <button className={selectedGuide && selectedGuide._id === g._id ? "btn-selected" : "btn"} onClick={() => setSelectedGuide(g)}>
              {selectedGuide && selectedGuide._id === g._id ? "Selected" : "Select"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
