import { useEffect, useState } from "react";
import { getStations, refillTank } from "../api";

export default function Stations() {
  const [stations, setStations] = useState([]);
  const [amounts, setAmounts] = useState({});
  const [loading, setLoading] = useState(false);
  const [refilling, setRefilling] = useState({});
  const [message, setMessage] = useState(null);

  async function loadStations() {
    setLoading(true);
    try {
      const data = await getStations();
      setStations(data || []);
    } catch (err) {
      console.error("Error fetching stations:", err);
      setMessage({ type: "error", text: "Failed to load stations." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStations();
  }, []);

  async function handleRefill(tankNumber) {
    const amount = Number(amounts[tankNumber] || 0);
    if (!amount) {
      setMessage({ type: "error", text: "Enter a refill amount." });
      return;
    }
    setRefilling(prev => ({ ...prev, [tankNumber]: true }));
    setMessage(null);
    try {
      await refillTank(tankNumber, amount);
      setAmounts(prev => ({ ...prev, [tankNumber]: "" }));
      await loadStations();
      setMessage({ type: "success", text: "Tank refilled successfully!" });
    } catch (err) {
      console.error("Refill failed:", err);
      setMessage({ type: "error", text: "Refill failed." });
    } finally {
      setRefilling(prev => ({ ...prev, [tankNumber]: false }));
    }
  }

  return (
    <div>
      <h2>Gas Refill Stations</h2>

      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      {loading ? (
        <div className="loading">Loading stations…</div>
      ) : stations.length === 0 ? (
        <div className="empty-state">No station data available.</div>
      ) : (
        <div>
          {stations.map((station) => (
            <div key={station.pump_number} className="station-card">
              <h3>Pump #{station.pump_number}</h3>
              <p><strong>Tank Number:</strong> {station.tank_number}</p>
              <p><strong>Capacity:</strong> {Number(station.capacity) ?? "—"} gallons</p>
              <p><strong>Current Amount:</strong> {Number(station.current_amount) ?? "—"} gallons</p>
              {station.capacity && station.current_amount && (
                <p><strong>Usage:</strong> {Math.round((station.current_amount / station.capacity) * 100)}%</p>
              )}
              <div className="station-refill-form">
                <input
                  type="number"
                  placeholder="Amount to refill (gallons)"
                  value={amounts[station.tank_number] || ""}
                  onChange={(e) => setAmounts(prev => ({ ...prev, [station.tank_number]: e.target.value }))}
                />
                <button onClick={() => handleRefill(station.tank_number)} disabled={!!refilling[station.tank_number]}>
                  {refilling[station.tank_number] ? "Refilling…" : "Refill Tank"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
