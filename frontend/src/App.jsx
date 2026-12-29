import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

export default function App() {
  return <div className="app-shell">
    <Navbar />
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/report" element={<ReportItem />} />
      <Route path="/browse" element={<BrowseItems />} />
      <Route path="/items/:id" element={<ItemDetails />} />
      <Route path="*" element={<main className="page"><h1>That page isn't here.</h1><a href="/">Back to overview</a></main>} />
    </Routes>
    <footer className="footer"><span>Made for a more helpful campus.</span><span>Ambikesh Singh · 2500320100168</span></footer>
  </div>;
}
