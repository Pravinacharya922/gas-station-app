import { useEffect, useState } from "react";
import { getAssociates, addAssociate, updateAssociate, deleteAssociate } from "../api";

export default function Associates() {
  const [associates, setAssociates] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [form, setForm] = useState({ 
    name: "", 
    birthdate: "", 
    ssn: "", 
    hours_worked: 0 
  });
  const [editingId, setEditingId] = useState(null);
  const [hoursForm, setHoursForm] = useState({ id: null, hours: 0 });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setAssociates(await getAssociates());
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleHoursChange(e) {
    setHoursForm({ ...hoursForm, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    if (editingId) {
      await updateAssociate(editingId, form);
      setEditingId(null);
    } else {
      await addAssociate(form);
    }
    setForm({ name: "", birthdate: "", ssn: "", hours_worked: 0 });
    load();
  }

  function startEdit(associate) {
    setForm({
      name: associate.name,
      birthdate: associate.birthdate,
      ssn: associate.ssn,
      hours_worked: associate.hours_worked
    });
    setEditingId(associate.associate_id);
  }

  function cancelEdit() {
    setForm({ name: "", birthdate: "", ssn: "", hours_worked: 0 });
    setEditingId(null);
  }

  async function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this associate?")) {
      await deleteAssociate(id);
      load();
    }
  }

  async function addHours(e) {
    e.preventDefault();
    if (hoursForm.id && hoursForm.hours > 0) {
      await updateAssociate(hoursForm.id, { hours_worked: parseFloat(hoursForm.hours) });
      setHoursForm({ id: null, hours: 0 });
      load();
    }
  }

  // Filter associates based on search query
  const filteredAssociates = associates.filter(associate => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      associate.name?.toLowerCase().includes(query) ||
      associate.ssn?.toLowerCase().includes(query) ||
      associate.associate_id?.toString().includes(query) ||
      associate.birthdate?.includes(query) ||
      associate.hours_worked?.toString().includes(query)
    );
  });

  return (
    <div style={{ padding: "20px", color: "#213547" }}>
      <h2 style={{ color: "#ffffff", fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>Associates Management</h2>

      <div style={{ 
        border: "1px solid #ddd", 
        padding: "20px", 
        marginBottom: "20px",
        borderRadius: "5px",
        backgroundColor: "#f9f9f9"
      }}>
        <h3 style={{ color: "#213547" }}>{editingId ? "Edit Associate" : "Add New Associate"}</h3>
        <form onSubmit={submit}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
              style={{ padding: "8px" }}
            />
            <input
              name="birthdate"
              type="date"
              placeholder="Birthdate"
              value={form.birthdate}
              onChange={handleChange}
              required
              style={{ padding: "8px" }}
            />
            <input
              name="ssn"
              placeholder="SSN (XXX-XX-XXXX)"
              value={form.ssn}
              onChange={handleChange}
              required
              pattern="\d{3}-\d{2}-\d{4}"
              style={{ padding: "8px" }}
            />
            {editingId && (
              <input
                name="hours_worked"
                type="number"
                step="0.1"
                placeholder="Hours Worked"
                value={form.hours_worked}
                onChange={handleChange}
                style={{ padding: "8px" }}
              />
            )}
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
                {editingId ? "Update" : "Add"} Associate
              </button>
              {editingId && (
                <button type="button" onClick={cancelEdit} style={{ padding: "8px 16px", cursor: "pointer" }}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      <div style={{ 
        border: "1px solid #ddd", 
        padding: "20px", 
        marginBottom: "20px",
        borderRadius: "5px",
        backgroundColor: "#f9f9f9"
      }}>
        <h3 style={{ color: "#213547" }}>Add Work Hours</h3>
        <form onSubmit={addHours}>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <select
              name="id"
              value={hoursForm.id || ""}
              onChange={handleHoursChange}
              required
              style={{ padding: "8px" }}
            >
              <option value="">Select Associate</option>
              {associates.map(a => (
                <option key={a.associate_id} value={a.associate_id}>
                  {a.name}
                </option>
              ))}
            </select>
            <input
              name="hours"
              type="number"
              step="0.1"
              min="0"
              placeholder="Hours"
              value={hoursForm.hours}
              onChange={handleHoursChange}
              required
              style={{ padding: "8px", width: "100px" }}
            />
            <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
              Add Hours
            </button>
          </div>
        </form>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px", flexWrap: "wrap", gap: "15px" }}>
          <h3 style={{ color: "#ffffff", margin: 0 }}>
            Associates List ({filteredAssociates.length}{searchQuery && ` of ${associates.length}`})
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              type="text"
              placeholder="Search associates by name, SSN, ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: "8px 12px",
                fontSize: "14px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                minWidth: "300px",
                backgroundColor: "#fff",
                color: "#000000"
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  backgroundColor: "#666",
                  color: "white",
                  border: "none",
                  borderRadius: "5px"
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
        {filteredAssociates.length === 0 ? (
          <p style={{ color: "#213547" }}>
            {searchQuery ? `No associates found matching "${searchQuery}"` : "No associates found."}
          </p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {filteredAssociates.map(associate => (
              <div
                key={associate.associate_id}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  borderRadius: "5px",
                  backgroundColor: "#fff",
                  color: "#213547"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: "0 0 10px 0", color: "#213547", fontSize: "18px", fontWeight: "bold" }}>{associate.name}</h4>
                    <p style={{ margin: "5px 0", color: "#213547" }}><strong>ID:</strong> {associate.associate_id}</p>
                    <p style={{ margin: "5px 0", color: "#213547" }}><strong>Birthdate:</strong> {associate.birthdate}</p>
                    <p style={{ margin: "5px 0", color: "#213547" }}><strong>SSN:</strong> {associate.ssn}</p>
                    <p style={{ margin: "5px 0", color: "#213547" }}>
                      <strong>Hours Worked (Week):</strong> 
                      <span style={{ 
                        backgroundColor: associate.hours_worked >= 40 ? "#4CAF50" : associate.hours_worked >= 20 ? "#ff9800" : "#f44336", 
                        color: "white", 
                        padding: "2px 8px", 
                        borderRadius: "8px", 
                        marginLeft: "8px",
                        fontSize: "14px",
                        fontWeight: "bold"
                      }}>
                        {associate.hours_worked || 0} hrs
                      </span>
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => startEdit(associate)}
                      style={{ padding: "6px 12px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "3px" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(associate.associate_id)}
                      style={{ padding: "6px 12px", cursor: "pointer", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "3px" }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
