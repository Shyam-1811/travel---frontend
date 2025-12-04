// frontend/src/components/AvailableFlights.jsx
import React, { useEffect, useState } from "react";

export default function AvailableFlights({ selectedFlight, setSelectedFlight, baseFrom, baseTo }) {
  const [flights, setFlights] = useState([]);
  const [query, setQuery] = useState({ from: baseFrom || "", to: baseTo || "", date: "" });

  useEffect(() => {
    // fetch flights (backend route /api/flights)
    fetch(`/api/flights?from=${encodeURIComponent(query.from)}&to=${encodeURIComponent(query.to)}&date=${query.date}`)
      .then((r) => r.json())
      .then((data) => setFlights(data || []))
      .catch(() => setFlights([]));
  }, [query.from, query.to, query.date]);

  return (
    <div className="available-flights card">
      <h3>Available Flights</h3>

      <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
        <input placeholder="From" value={query.from} onChange={(e) => setQuery(q => ({...q, from:e.target.value}))} />
        <input placeholder="To" value={query.to} onChange={(e) => setQuery(q => ({...q, to:e.target.value}))} />
        <input type="date" value={query.date} onChange={(e) => setQuery(q => ({...q, date:e.target.value}))} />
      </div>

      <div>
        {flights.length === 0 && <div>No flights found. Try different dates.</div>}
        {flights.map((f) => (
          <div key={f._id} style={{ display: "flex", justifyContent: "space-between", padding: 8, borderBottom: "1px solid #eee" }}>
            <div>
              <div><strong>{f.airline}</strong> — {f.flightNumber}</div>
              <div>{f.from} → {f.to} — Departs: {new Date(f.departure).toLocaleString()}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div>Rs. {f.price}</div>
              <button className={selectedFlight && selectedFlight._id === f._id ? "btn-selected" : "btn"} onClick={() => setSelectedFlight(f)}>
                {selectedFlight && selectedFlight._id === f._id ? "Selected" : "Select"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
