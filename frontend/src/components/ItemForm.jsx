import { useState } from "react";
import { createItem } from "../services/item.service";

const blank = {
  itemName: "", description: "", reportType: "Lost", category: "Electronics",
  location: "", reportDate: new Date().toISOString().slice(0, 10),
  studentName: "", rollNumber: "", contactEmail: ""
};

export default function ItemForm({ onCreated }) {
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      await createItem(form);
      setForm(blank);
      onCreated?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <div className="form-grid">
        <label>Item name<input name="itemName" value={form.itemName} onChange={change} placeholder="e.g. Blue water bottle" required maxLength="100" /></label>
        <label>Report type<select name="reportType" value={form.reportType} onChange={change}><option>Lost</option><option>Found</option></select></label>
        <label>Category<select name="category" value={form.category} onChange={change}>{["Electronics","ID Card","Books","Bags","Accessories","Other"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Where was it lost / found?<input name="location" value={form.location} onChange={change} placeholder="e.g. Library, first floor" required /></label>
        <label>Date<input type="date" name="reportDate" value={form.reportDate} onChange={change} required /></label>
        <label>Your name<input name="studentName" value={form.studentName} onChange={change} required /></label>
        <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={change} required /></label>
        <label>Contact email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required /></label>
        <label className="full">A few details<textarea name="description" value={form.description} onChange={change} placeholder="Colour, brand, identifying marks or anything that could help..." rows="4" required maxLength="1000" /></label>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="form-actions"><span className="muted small">New reports are added with Open status.</span><button className="button" disabled={busy}>{busy ? "Submitting..." : "Submit report"}</button></div>
    </form>
  );
}
