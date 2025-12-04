// frontend/src/components/LocalTransport.jsx
import React from "react";

const OPTIONS = [
  { id: "bus", label: "Bus", price: 200 },
  { id: "train", label: "Train", price: 300 },
  { id: "cab", label: "Cab", price: 800 }
];

export default function LocalTransport({ transport, setTransport }) {
  const toggle = (opt) => {
    const exists = transport.find(t => t.id === opt.id);
    if (exists) setTransport(transport.filter(t => t.id !== opt.id));
    else setTransport([...transport, { ...opt }]);
  };

  return (
    <div className="local-transport card">
      <h3>Local Transportation</h3>
      {OPTIONS.map(o => (
        <label key={o.id} style={{ display: "flex", justifyContent: "space-between", padding: 8 }}>
          <div>
            <input type="checkbox" checked={!!transport.find(t => t.id === o.id)} onChange={() => toggle(o)} />
            <span style={{ marginLeft: 8 }}>{o.label}</span>
          </div>
          <div>Rs. {o.price}</div>
        </label>
      ))}
    </div>
  );
}
