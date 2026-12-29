import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboard } from "../services/dashboard.service";
import { getItems } from "../services/item.service";
import ItemList from "../components/ItemList";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getDashboard(), getItems()]).then(([s, list]) => {
      setStats(s); setRecent(list.items.slice(0, 4));
    }).catch(err => setError(err.message));
  }, []);
  const cards = stats ? [
    ["All reports", stats.totalReports, "Everything shared on campus"],
    ["Lost items", stats.totalLostItems, "Still looking for their owner"],
    ["Found items", stats.totalFoundItems, "Items handed in or spotted"],
    ["Open reports", stats.totalOpenReports, "Need a little attention"],
    ["Returned", stats.totalReturnedItems, "Back where they belong"]
  ] : [];
  return <main className="page">
    <section className="hero">
      <div><p className="eyebrow">A LITTLE HELP GOES A LONG WAY</p><h1>Good things find<br/><em>their way back.</em></h1><p className="hero-copy">Lost something around campus? Found something that isn't yours? Share it here and help it get home.</p>
      <div className="hero-actions"><Link className="button" to="/report">Report an item <span>↗</span></Link><Link className="quiet-link" to="/browse">Look through reports →</Link></div></div>
      <div className="hero-art"><div className="sun"></div><div className="art-note"><span>FOUND</span><strong>Small things<br/>matter.</strong><small>Campus community board</small></div><div className="art-scribble">✳</div></div>
    </section>
    {error && <p className="error">{error}</p>}
    <section className="section-head"><div><p className="eyebrow">THE BIG PICTURE</p><h2>Campus at a glance</h2></div><span className="muted">Live report totals</span></section>
    <div className="stats-grid">{cards.length ? cards.map(([label, value, note], i) => <div className={`stat-card stat-${i}`} key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>) : <div className="empty">Loading dashboard totals...</div>}</div>
    <section className="section-head recent-head"><div><p className="eyebrow">FRESH OFF THE BOARD</p><h2>Recently reported</h2></div><Link className="text-link" to="/browse">See all reports ↗</Link></section>
    <ItemList items={recent} loading={!stats && !error} />
  </main>;
}
