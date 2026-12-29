import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <NavLink to="/" className="brand"><span className="brand-mark">↗</span> campus<span>kind</span></NavLink>
      <nav>
        <NavLink to="/" end>Overview</NavLink>
        <NavLink to="/browse">Browse items</NavLink>
        <NavLink to="/report" className="nav-cta">+ Report an item</NavLink>
      </nav>
    </header>
  );
}
