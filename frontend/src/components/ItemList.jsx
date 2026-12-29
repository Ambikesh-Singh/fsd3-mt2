import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ItemList({ items, loading, onDelete }) {
  if (loading) return <div className="empty">Loading reports...</div>;
  if (!items.length) return <div className="empty"><strong>No reports found.</strong><p>Try another search, or add the first report.</p></div>;
  return <div className="item-list">
    {items.map(item => <article className="item-row" key={item._id}>
      <div className="item-icon">{item.category === "Electronics" ? "⌁" : item.category === "Books" ? "▤" : item.category === "ID Card" ? "▣" : "◈"}</div>
      <div className="item-main">
        <div className="item-title-line"><Link to={`/items/${item._id}`}>{item.itemName}</Link><StatusBadge status={item.status} /></div>
        <p>{item.reportType} · {item.category} · {item.location}</p>
        <small>Reported by {item.studentName} · {new Date(item.reportDate).toLocaleDateString()}</small>
      </div>
      <div className="row-actions"><Link className="text-link" to={`/items/${item._id}`}>Details ↗</Link>{onDelete && <button className="delete-link" onClick={() => onDelete(item._id)}>Delete</button>}</div>
    </article>)}
  </div>;
}
