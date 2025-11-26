import { useEffect, useState } from "react";
import { getStations, refillStation } from "../api";

export default function Stations() {
  const [stations, setStations] = useState([]);
  const [refillForm, setRefillForm] = useState({ tankNumber: null, amount: 0 });
  const [removeForm, setRemoveForm] = useState({ tankNumber: null, amount: 0 });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setStations(await getStations());
  }

  function handleRefillChange(e) {
    setRefillForm({ ...refillForm, [e.target.name]: e.target.value });
  }

  function handleRemoveChange(e) {
    setRemoveForm({ ...removeForm, [e.target.name]: e.target.value });
  }

  async function handleRefill(e) {
    e.preventDefault();
    if (refillForm.tankNumber && refillForm.amount > 0) {
      const tank = stations.find(s => s.tank_number === parseInt(refillForm.tankNumber));
      if (tank) {
        const newAmount = tank.current_amount + parseFloat(refillForm.amount);
        if (newAmount > tank.capacity) {
          alert(`Error: Refilling ${refillForm.amount} gallons would exceed tank capacity of ${tank.capacity} gallons. Maximum refill: ${(tank.capacity - tank.current_amount).toFixed(2)} gallons.`);
          return;
        }
        await refillStation(refillForm.tankNumber, parseFloat(refillForm.amount));
        setRefillForm({ tankNumber: null, amount: 0 });
        load();
      }
    }
  }

  async function handleRemove(e) {
    e.preventDefault();
    if (removeForm.tankNumber && removeForm.amount > 0) {
      const tank = stations.find(s => s.tank_number === parseInt(removeForm.tankNumber));
      if (tank) {
        const newAmount = tank.current_amount - parseFloat(removeForm.amount);
        if (newAmount < 0) {
          alert(`Error: Removing ${removeForm.amount} gallons would result in negative amount. Maximum removal: ${tank.current_amount.toFixed(2)} gallons.`);
          return;
        }
        // Pass negative amount to subtract
        await refillStation(removeForm.tankNumber, -parseFloat(removeForm.amount));
        setRemoveForm({ tankNumber: null, amount: 0 });
        load();
      }
    }
  }

  // Group stations by tank
  const tanksMap = {};
  stations.forEach(station => {
    if (!tanksMap[station.tank_number]) {
      tanksMap[station.tank_number] = {
        tank_number: station.tank_number,
        capacity: station.capacity,
        current_amount: station.current_amount,
        pumps: []
      };
    }
    tanksMap[station.tank_number].pumps.push(station.pump_number);
  });

  const tanks = Object.values(tanksMap);

  return (
    <div style={{ padding: "20px", color: "#213547" }}>
      <h2 style={{ color: "#ffffff", fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>Gas Refill Stations Management</h2>

      <div style={{ 
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
        marginBottom: "20px"
      }}>
        <div style={{ 
          border: "1px solid #ddd", 
          padding: "20px", 
          borderRadius: "5px",
          backgroundColor: "#f9f9f9"
        }}>
          <h3 style={{ color: "#213547" }}>Refill Tank</h3>
          <form onSubmit={handleRefill}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <select
                name="tankNumber"
                value={refillForm.tankNumber || ""}
                onChange={handleRefillChange}
                required
                style={{ padding: "8px", width: "100%" }}
              >
                <option value="">Select Tank</option>
                {tanks.map(tank => (
                  <option key={tank.tank_number} value={tank.tank_number}>
                    Tank #{tank.tank_number} (Current: {tank.current_amount.toFixed(2)} / {tank.capacity.toFixed(2)} gallons)
                  </option>
                ))}
              </select>
              <input
                name="amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="Gallons to Add"
                value={refillForm.amount}
                onChange={handleRefillChange}
                required
                style={{ padding: "8px", width: "100%" }}
              />
              <button type="submit" style={{ padding: "8px 16px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "5px" }}>
                Refill Tank
              </button>
            </div>
          </form>
        </div>

        <div style={{ 
          border: "1px solid #ddd", 
          padding: "20px", 
          borderRadius: "5px",
          backgroundColor: "#f9f9f9"
        }}>
          <h3 style={{ color: "#213547" }}>Remove Fuel</h3>
          <form onSubmit={handleRemove}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <select
                name="tankNumber"
                value={removeForm.tankNumber || ""}
                onChange={handleRemoveChange}
                required
                style={{ padding: "8px", width: "100%" }}
              >
                <option value="">Select Tank</option>
                {tanks.map(tank => (
                  <option key={tank.tank_number} value={tank.tank_number}>
                    Tank #{tank.tank_number} (Current: {tank.current_amount.toFixed(2)} / {tank.capacity.toFixed(2)} gallons)
                  </option>
                ))}
              </select>
              <input
                name="amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="Gallons to Remove"
                value={removeForm.amount}
                onChange={handleRemoveChange}
                required
                style={{ padding: "8px", width: "100%" }}
              />
              <button type="submit" style={{ padding: "8px 16px", cursor: "pointer", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "5px" }}>
                Remove Fuel
              </button>
            </div>
          </form>
        </div>
      </div>

      <div>
        <h3 style={{ color: "#ffffff" }}>Stations Overview</h3>
        {tanks.length === 0 ? (
          <p style={{ color: "#213547" }}>No station data loaded yet.</p>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {tanks.map(tank => {
              const percentage = (tank.current_amount / tank.capacity) * 100;
              const isLow = percentage < 20;
              const isMedium = percentage >= 20 && percentage < 50;
              
              return (
                <div
                  key={tank.tank_number}
                  style={{
                    border: "2px solid #ccc",
                    padding: "20px",
                    borderRadius: "5px",
                    backgroundColor: "#fff",
                    color: "#213547"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "15px" }}>
                    <div>
                      <h3 style={{ margin: "0 0 10px 0", color: "#213547" }}>Tank #{tank.tank_number}</h3>
                      <p style={{ margin: "5px 0", color: "#213547" }}><strong>Capacity:</strong> {tank.capacity.toFixed(2)} gallons</p>
                      <p style={{ margin: "5px 0", color: "#213547" }}><strong>Current Amount:</strong> {tank.current_amount.toFixed(2)} gallons</p>
                      <p style={{ margin: "5px 0", color: "#213547" }}><strong>Available:</strong> {(tank.capacity - tank.current_amount).toFixed(2)} gallons</p>
                      <p style={{ margin: "5px 0", color: "#213547" }}>
                        <strong>Status:</strong>{" "}
                        <span style={{ 
                          color: isLow ? "#f44336" : isMedium ? "#ff9800" : "#4CAF50",
                          fontWeight: "bold"
                        }}>
                          {percentage.toFixed(1)}% Full
                          {isLow && " (LOW)"}
                          {isMedium && " (MEDIUM)"}
                        </span>
                      </p>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: "10px" }}>
                    <div style={{ 
                      width: "100%", 
                      height: "25px", 
                      backgroundColor: "#e0e0e0", 
                      borderRadius: "5px",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${percentage}%`,
                        height: "100%",
                        backgroundColor: isLow ? "#f44336" : isMedium ? "#ff9800" : "#4CAF50",
                        transition: "width 0.3s ease"
                      }}></div>
                    </div>
                  </div>

                  <div>
                    <p style={{ margin: "10px 0 5px 0", color: "#213547" }}><strong>Connected Pumps:</strong></p>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {tank.pumps.map(pumpNumber => (
                        <button
                          key={pumpNumber}
                          type="button"
                          onClick={() => {
                            setRefillForm({ ...refillForm, tankNumber: tank.tank_number.toString() });
                            setRemoveForm({ ...removeForm, tankNumber: tank.tank_number.toString() });
                          }}
                          style={{
                            padding: "8px 15px",
                            backgroundColor: "#2196F3",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            fontSize: "14px",
                            cursor: "pointer",
                            fontWeight: "500",
                            transition: "background-color 0.2s",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = "#1976D2"}
                          onMouseLeave={(e) => e.target.style.backgroundColor = "#2196F3"}
                        >
                          Pump #{pumpNumber}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
