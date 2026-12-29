import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteItem, getItem, updateItem } from "../services/item.service";
import StatusBadge from "../components/StatusBadge";

export default function ItemDetails() {
  const { id } = useParams(); const navigate = useNavigate();
  const [item, setItem] = useState(null); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { getItem(id).then(data => setItem(data.item)).catch(err => setError(err.message)); }, [id]);
  async function changeStatus(status) {
    setBusy(true); setError("");
    try { const data = await updateItem(id, { status }); setItem(data.item); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  async function remove() {
    if (!window.confirm("Delete this report?")) return;
    try { await deleteItem(id); navigate("/browse"); } catch (err) { setError(err.message); }
  }
  if (error && !item) return <main className="page"><p className="error">{error}</p><Link to="/browse">Back to reports</Link></main>;
  if (!item) return <main className="page">Loading report...</main>;
  return <main className="page narrow">
    <Link className="back-link" to="/browse">← Back to reports</Link>
    <div className="detail-top"><div><p className="eyebrow">{item.reportType.toUpperCase()} ITEM REPORT</p><h1 className="page-title">{item.itemName}</h1></div><StatusBadge status={item.status}/></div>
    <section className="detail-card"><p className="detail-description">{item.description}</p>
      <div className="detail-grid">
        {[["Category",item.category],["Location",item.location],["Date",new Date(item.reportDate).toLocaleDateString()],["Reported by",item.studentName],["Roll number",item.rollNumber],["Contact email",item.contactEmail]].map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}
      </div>
      <div className="status-control"><div><strong>Update report status</strong><p className="muted small">Change this when the item is claimed or returned.</p></div>
        <div className="status-buttons"><button disabled={busy || item.status==="Claimed"} onClick={()=>changeStatus("Claimed")}>Mark claimed</button><button disabled={busy || item.status==="Returned"} onClick={()=>changeStatus("Returned")}>Mark returned</button></div>
      </div>
    </section>
    {error && <p className="error">{error}</p>}<button className="delete-link danger" onClick={remove}>Delete this report</button>
  </main>;
}
