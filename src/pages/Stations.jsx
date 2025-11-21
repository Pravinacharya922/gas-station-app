import { useEffect, useState } from "react";

export default function Stations() {
  const [stations, setStations] = useState([]);

  // Load station data from backend
  async function loadStations() {
    try {
      const res = await fetch("http://localhost:4000/stations");
      const data = await res.json();
      setStations(data);
    } catch (err) {
      console.error("Error fetching stations:", err);
    }
  }

  useEffect(() => {
    loadStations();
  }, []);

  return (
    <div>
      <h2>Gas Refill Stations</h2>

      {stations.length === 0 ? (
        <p>No station data loaded yet.</p>
      ) : (
        stations.map((station) => (
          <div
            key={station.pump_number}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <h3>Pump #{station.pump_number}</h3>
            <p>Tank Number: {station.tank_number}</p>
            <p>Capacity: {station.capacity} gallons</p>
            <p>Current Amount: {station.current_amount} gallons</p>
          </div>
        ))
      )}
    </div>
  );
}
