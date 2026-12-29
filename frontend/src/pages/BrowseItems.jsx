import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { deleteItem, getItems } from "../services/item.service";
import ItemList from "../components/ItemList";

export default function BrowseItems() {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ search: "", reportType: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true); setError("");
    try { const data = await getItems(filters); setItems(data.items); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [filters.search, filters.reportType, filters.category]);
  async function remove(id) {
    if (!window.confirm("Delete this report? This cannot be undone.")) return;
    try { await deleteItem(id); load(); } catch (err) { setError(err.message); }
  }
  return <main className="page">
    <p className="eyebrow">THE COMMUNITY BOARD</p><h1 className="page-title">Take a <em>look around.</em></h1>
    <p className="intro">Search the board or narrow it down. Maybe what someone found is exactly what you've been looking for.</p>
    {location.state?.notice && <p className="success">{location.state.notice}</p>}
    <section className="filters">
      <input aria-label="Search item name" placeholder="Search by item name..." value={filters.search} onChange={e => setFilters({...filters, search:e.target.value})} />
      <select aria-label="Filter report type" value={filters.reportType} onChange={e => setFilters({...filters, reportType:e.target.value})}><option value="">All reports</option><option>Lost</option><option>Found</option></select>
      <select aria-label="Filter category" value={filters.category} onChange={e => setFilters({...filters, category:e.target.value})}><option value="">Every category</option>{["Electronics","ID Card","Books","Bags","Accessories","Other"].map(x=><option key={x}>{x}</option>)}</select>
    </section>
    {error && <p className="error">{error}</p>}
    <div className="results-label">{loading ? "Checking the board..." : `${items.length} report${items.length === 1 ? "" : "s"} found`}</div>
    <ItemList items={items} loading={loading} onDelete={remove} />
  </main>;
}
