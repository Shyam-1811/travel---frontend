// inside your TourDetails.jsx (or equivalent)
import React, { useState, useEffect } from "react";
import PassengersForm from "../components/PassengersForm";
import AvailableFlights from "../components/AvailableFlights";
import LocalTransport from "../components/LocalTransport";
import GuidesList from "../components/GuidesList";
import { calculateGrossPrice } from "../utils/calcPrice";

export default function TourDetails({ tour /* from props/router */ }) {
  const [persons, setPersons] = useState(1);
  const [passengers, setPassengers] = useState([{ name: "", age: "" }]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [transport, setTransport] = useState([]); // array of transport opts
  const [selectedGuide, setSelectedGuide] = useState(null);

  useEffect(() => {
    // keep passengers length in sync with persons
    setPassengers(ps => {
      const next = [...ps];
      while (next.length < persons) next.push({ name: "", age: "" });
      while (next.length > persons) next.pop();
      return next;
    });
  }, [persons]);

  const gross = calculateGrossPrice({
    basePerHead: tour.price || 0, // adjust according to your prop
    persons,
    flight: selectedFlight,
    transport,
    guide: selectedGuide
  });

  return (
    <div className="tour-details-grid">
      {/* left: tour info etc */}

      {/* right: booking column */}
      <div className="booking-column">
        <label>Number of Persons</label>
        <select value={persons} onChange={(e) => setPersons(Number(e.target.value))}>
          {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
        </select>

        <PassengersForm count={persons} passengers={passengers} setPassengers={setPassengers} />

        <AvailableFlights selectedFlight={selectedFlight} setSelectedFlight={setSelectedFlight} baseFrom={tour.from} baseTo={tour.to} />

        <LocalTransport transport={transport} setTransport={setTransport} />

        <GuidesList selectedGuide={selectedGuide} setSelectedGuide={setSelectedGuide} />

        <div className="price-summary card">
          <div>Gross Price: <strong>Rs. {gross}</strong></div>
          {/* optionally show breakdown */}
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="btn-primary" onClick={() => handleBookingSubmit({ passengers, selectedFlight, transport, selectedGuide, gross })}>
            Book
          </button>
        </div>

        <div style={{ marginTop: 16 }}>
          <p>For any queries please click the <a href="/contact" className="link">Contact</a> button.</p>
        </div>
      </div>
    </div>
  );
}
