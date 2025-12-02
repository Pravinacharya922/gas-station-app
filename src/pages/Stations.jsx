import { useEffect, useState } from "react";
import { createStation, getStations, refillTank, drainTank, deleteStation } from "../api";

export default function Stations() {
  const [stations, setStations] = useState([]);
  const [amounts, setAmounts] = useState({});
  const [loading, setLoading] = useState(false);
  const [refilling, setRefilling] = useState({});
  const [drainAmounts, setDrainAmounts] = useState({});
  const [draining, setDraining] = useState({});
  const [message, setMessage] = useState(null);
  const [formCapacity, setFormCapacity] = useState(null);
  const [formCurrCap, setFormCurrCap] = useState(null);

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

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      let capacity = Number(formCapacity);
      let currentCapacity = Number(formCurrCap);
      if (formCapacity == null || currentCapacity == null || Number.isNaN(capacity) || Number.isNaN(currentCapacity)) { return; }

      if (currentCapacity > capacity) { return; }
      await createStation(formCapacity, formCurrCap);
      loadStations();
      setFormCapacity('');
      setFormCurrCap('');
      setMessage({ type: "success", text: "New Tank Created!" });
    } catch (e) {
      console.error(e.message);
    }
  }

  async function handleRefill(e, tankNumber) {
    e.preventDefault();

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

  async function handleDrain(tankNumber) {
    const amount = Number(drainAmounts[tankNumber] || 0);
    if (!amount) {
      setMessage({ type: "error", text: "Enter a drain amount." });
      return;
    }

    setDraining(prev => ({ ...prev, [tankNumber]: true }));
    setMessage(null);

    try {
      await drainTank(tankNumber, amount); 
      setDrainAmounts(prev => ({ ...prev, [tankNumber]: "" }));
      await loadStations();
      setMessage({ type: "success", text: "Tank drained successfully!" });
    } catch (err) {
      console.error("Drain failed:", err);
      setMessage({ type: "error", text: "Drain failed." });
    } finally {
      setDraining(prev => ({ ...prev, [tankNumber]: false }));
    }
  }

  async function handleDeleteStation(pumpNumber) {
    const confirmed = window.confirm("Are you sure you want to delete this station?");
    if (!confirmed) return;

    try {
      await deleteStation(pumpNumber); 
      await loadStations();
      setMessage({ type: "success", text: "Station deleted successfully!" });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to delete station." });
    }
  }


  return (
    <div>
      <h2>Gas Refill Stations</h2>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
          <button className="close-message" onClick={() => setMessage(null)}>x</button>
        </div>
        )}

      <form className="form-group create-station-form" onSubmit={(e) => { handleSubmit(e); }}>
        <label htmlFor="capacity">Capacity: </label>
        <input
          type="number"
          id="capacity"
          value={formCapacity}
          min="1"
          onChange={(e) => setFormCapacity(e.target.value)}
        />

        <label htmlFor="curr-capacity">Current Fill: </label>
        <input
          type="number"
          id="curr-capacity"
          value={formCurrCap}
          min="0"
          max={formCapacity || 100}
          onChange={(e) => setFormCurrCap(e.target.value)}
        />

        <button id="new-station-btn">Add New Station</button>
      </form>

      {loading ? (
        <div className="loading">Loading stations…</div>
      ) : stations.length === 0 ? (
        <div className="empty-state">No station data available.</div>
      ) : (
        <div>
          {stations.map((station) => ( 
            <div key={station.pump_number} className="station-card">
              <div className="station-header"> 
                <h3>Pump #{station.pump_number}</h3>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteStation(station.pump_number)}
                >
                  Delete
                </button>
              </div>
              <p><strong>Tank Number:</strong> {station.tank_number}</p>
              <p><strong>Capacity:</strong> {Number(station.capacity) ?? "—"} gallons</p>
              <p><strong>Current Amount of Fuel In Tank:</strong> {Number(station.current_amount) ?? "—"} gallons</p>
              <p>
                <strong>Fill Level:</strong> {(station.capacity && station.current_amount) ? `${Math.round((station.current_amount / station.capacity) * 100)}%` : '0%'}
              </p>

              
              <form className="station-refill-form" onSubmit={(e) => {
                //if (Number(amounts[station.tankNumber]) > Number(station.capacity) - Number(station.current_amount)) { return; }
                handleRefill(e, station.tank_number);
                }}>
                <input
                  type="number"
                  min="0"
                  max={station.capacity - station.current_amount}
                  placeholder="Amount to refill (gallons)"
                  value={amounts[station.tank_number] || ""}
                  onChange={(e) => setAmounts(prev => ({ ...prev, [station.tank_number]: e.target.value }))}
                />
                <button disabled={!!refilling[station.tank_number]}>
                  {refilling[station.tank_number] ? "Refilling…" : "Refill Tank"}
                </button>
              </form>

              <form
                className="station-drain-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleDrain(station.tank_number);
                }}
              >
                <input
                  type="number"
                  min="0"
                  max={station.current_amount} // cannot drain more than available
                  placeholder="Amount to drain (gallons)"
                  value={drainAmounts[station.tank_number] || ""}
                  onChange={(e) => {
                    let value = Number(e.target.value);
                    if (value > station.current_amount) value = station.current_amount;
                    if (value < 0) value = 0;
                    setDrainAmounts(prev => ({ ...prev, [station.tank_number]: value }));
                  }}
                />
                <button disabled={!!draining[station.tank_number]}>
                  {draining[station.tank_number] ? "Draining…" : "Drain Tank"}
                </button>
              </form>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
