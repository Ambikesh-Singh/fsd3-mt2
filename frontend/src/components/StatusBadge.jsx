export default function StatusBadge({ status }) {
  return <span className={`status status-${status?.toLowerCase() || "open"}`}>{status || "Open"}</span>;
}
