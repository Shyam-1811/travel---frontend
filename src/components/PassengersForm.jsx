// frontend/src/components/PassengersForm.jsx
import React from "react";

export default function PassengersForm({ count, passengers, setPassengers }) {
  // ensure passengers array length = count
  const ensure = () => {
    const base = [...passengers];
    while (base.length < count) base.push({ name: "", age: "" });
    while (base.length > count) base.pop();
    return base;
  };
  const list = ensure();

  const update = (idx, field, value) => {
    const next = [...list];
    next[idx] = { ...next[idx], [field]: value };
    setPassengers(next);
  };

  return (
    <div className="passengers-form">
      {count === 0 && <p>Select number of travellers above to enter names & ages.</p>}
      {list.map((p, i) => (
        <div key={i} style={{ display: "flex", gap: 12, marginBottom: 8 }}>
          <input
            value={p.name}
            onChange={(e) => update(i, "name", e.target.value)}
            placeholder={`Person ${i + 1} full name`}
            className="input"
            style={{ flex: 2 }}
          />
          <input
            value={p.age}
            onChange={(e) => update(i, "age", e.target.value)}
            placeholder="Age"
            type="number"
            min="0"
            className="input"
            style={{ width: 100 }}
          />
        </div>
      ))}
    </div>
  );
}
