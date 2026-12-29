import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";

export default function ReportItem() {
  const navigate = useNavigate();
  return <main className="page narrow">
    <p className="eyebrow">ADD TO THE COMMUNITY BOARD</p><h1 className="page-title">Tell us what <em>happened.</em></h1>
    <p className="intro">A few useful details make it much easier for the right person to recognise an item. Please don't include passwords or other private information.</p>
    <ItemForm onCreated={() => navigate("/browse", { state: { notice: "Your report is on the board. Thanks for helping out!" } })} />
  </main>;
}
