import { label, type Entry } from "../api";

type Props = { reference: string; rows: Entry[]; onClose: () => void };

export default function HistoryCard({ reference, rows, onClose }: Props) {
  return (
    <div className="card">
      <b>History of {reference}</b>
      {rows.length === 0 && <p>No changes yet.</p>}
      {rows.map((h) => (
        <p key={h.id}>{h.changedAt.slice(0, 16).replace("T", " ")} UTC: {label(h.change)}, by {h.changedBy}</p>
      ))}
      <button onClick={onClose}>Close</button>
    </div>
  );
}