import { useEffect, useState } from "react";
import { getAssociates, addAssociate, updateAssociateHours, deleteAssociate } from "../api";

export default function Associates() {
  const [associates, setAssociates] = useState([]);
  const [form, setForm] = useState({ name: "", birthdate: "", ssn: "" });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [hoursInput, setHoursInput] = useState({});

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await getAssociates();
      setAssociates(data || []);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to load associates." });
    } finally {
      setLoading(false);
    }
  }

  function validateBirthdate(birthdate) {
    if (!birthdate) return "Birthdate is required.";
    const regex = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])-(\d{4})$/;
    if (!regex.test(birthdate)) {
      return "Birthdate must be in MM-DD-YYYY format.";
    }

    const [month, day, year] = birthdate.split("-").map(Number);
    const yearNum = parseInt(year);

    // Check year is not beyond 2024
    if (yearNum > 2024) {
      return "Year cannot be beyond 2024.";
    }

    // Check year is reasonable (not too old, e.g., before 1900)
    if (yearNum < 1900) {
      return "Year must be 1900 or later.";
    }

    // Days per month (non-leap year)
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    // Check for leap year
    const isLeapYear = (yearNum % 4 === 0 && yearNum % 100 !== 0) || (yearNum % 400 === 0);
    if (isLeapYear) {
      daysInMonth[1] = 29;
    }

    // Validate day for the month
    const maxDays = daysInMonth[month - 1];
    if (day > maxDays) {
      if (month === 2) {
        return `February has ${maxDays} days in ${yearNum}.`;
      }
      return `${month} has ${maxDays} days.`;
    }

    // Validate date is valid
    const date = new Date(`${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`);
    if (isNaN(date.getTime())) {
      return "Invalid birthdate.";
    }

    return null;
  }

  function validateSSN(ssn) {
    if (!ssn) return "SSN is required.";
    const cleanSSN = ssn.replace(/-/g, "");
    if (!/^\d{9}$/.test(cleanSSN)) {
      return "SSN must be 9 digits (format: XXX-XX-XXXX or XXXXXXXXX).";
    }
    if (cleanSSN === "000000000" || cleanSSN === "111111111" || cleanSSN === "222222222" ||
        cleanSSN === "333333333" || cleanSSN === "444444444" || cleanSSN === "555555555" ||
        cleanSSN === "666666666" || cleanSSN === "777777777" || cleanSSN === "888888888" ||
        cleanSSN === "999999999") {
      return "Invalid SSN (all same digits).";
    }
    return null;
  }

  function handleChange(e) {
    let value = e.target.value;
    if (e.target.name === "ssn") {
      value = value.replace(/[^\d-]/g, "");
      if (value.length <= 11) {
        value = value.replace(/^(\d{0,3})-?(\d{0,2})-?(\d{0,4})$/, "$1-$2-$3").replace(/-+$/, "");
      }
    } else if (e.target.name === "birthdate") {
      value = value.replace(/[^\d-]/g, "");
      if (value.length <= 10) {
        value = value.replace(/^(\d{0,2})-?(\d{0,2})-?(\d{0,4})$/, "$1-$2-$3").replace(/-+$/, "");
      }
    }
    setForm({ ...form, [e.target.name]: value });
  }

  async function submit(e) {
    e.preventDefault();
    setMessage(null);

    const birthdateError = validateBirthdate(form.birthdate);
    if (birthdateError) {
      setMessage({ type: "error", text: birthdateError });
      return;
    }

    const ssnError = validateSSN(form.ssn);
    if (ssnError) {
      setMessage({ type: "error", text: ssnError });
      return;
    }

    setSubmitting(true);
    try {
      const cleanSSN = form.ssn.replace(/-/g, "");
      await addAssociate({ ...form, ssn: cleanSSN });
      setForm({ name: "", birthdate: "", ssn: "" });
      setMessage({ type: "success", text: "Associate added successfully!" });
      await load();
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to add associate." });
    } finally {
      setSubmitting(false);
    }
  }

  async function addHours(id, hours) {
    setMessage(null);
    if (!hours || hours <= 0) {
      setMessage({ type: "error", text: "Enter a valid number of hours." });
      return;
    }
    try {
      await updateAssociateHours(id, Number(hours));
      setHoursInput(prev => ({ ...prev, [id]: "" }));
      await load();
      setMessage({ type: "success", text: `Added ${hours} hours successfully!` });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to update hours." });
    }
  }

  async function remove(id) {
    if (!confirm("Delete this associate?")) return;
    setMessage(null);
    try {
      await deleteAssociate(id);
      await load();
      setMessage({ type: "success", text: "Associate deleted successfully!" });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to delete associate." });
    }
  }

  return (
    <div>
      <h2>Associates Management</h2>

      <form onSubmit={submit} className="form-group">
        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input name="birthdate" placeholder="Birthdate (MM-DD-YYYY)" value={form.birthdate} onChange={handleChange} maxLength={10} />
        <input name="ssn" placeholder="SSN (XXX-XX-XXXX)" value={form.ssn} onChange={handleChange} maxLength={11} />
        <button disabled={submitting}>{submitting ? "Adding…" : "Add Associate"}</button>
      </form>

      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      {loading ? (
        <div className="loading">Loading associates…</div>
      ) : associates.length === 0 ? (
        <div className="empty-state">No associates yet. Add one to get started!</div>
      ) : (
        <div className="items-list">
          {associates.map((a) => (
            <div key={a.associate_id} className="item-row">
              <div className="item-info">
                <strong>{a.name}</strong>
                <small>DOB: {a.birthdate || "N/A"} | SSN: ***-**-{a.ssn?.slice(-4) || "****"}</small>
                <small style={{ marginTop: "0.3rem" }}>Total Hours: {a.hours_worked}</small>
              </div>
              <div className="item-actions" style={{ flexDirection: "column", alignItems: "flex-end", gap: "0.5rem" }}>
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <input
                    type="number"
                    placeholder="Hours"
                    min="0.5"
                    step="0.5"
                    value={hoursInput[a.associate_id] || ""}
                    onChange={(e) => setHoursInput(prev => ({ ...prev, [a.associate_id]: e.target.value }))}
                    style={{ width: "60px", padding: "0.4rem", borderRadius: "4px", border: "1px solid #ddd" }}
                  />
                  <button className="secondary" onClick={() => addHours(a.associate_id, hoursInput[a.associate_id])}>Add Hours</button>
                </div>
                <button className="delete-btn" onClick={() => remove(a.associate_id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
  