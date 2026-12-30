import { useEffect, useState } from "react";
import { api, type Order, type Entry } from "../api";
import Filters from "./Filters";
import HistoryCard from "./HistoryCard";
import OrderRow from "./OrderRow";

export default function TeamPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stage, setStage] = useState("");
  const [flag, setFlag] = useState("");
  const [name, setName] = useState("");
  const [history, setHistory] = useState<{ ref: string; rows: Entry[] }>();
  const [topOnly, setTopOnly] = useState(false);

  const load = () => api("/api/orders").then(setOrders).catch((e) => alert(e.message));
  useEffect(() => { load(); }, []);

  async function move(ref: string, action: string) {
    const reason = action === "HOLD" ? prompt("Why is it on hold?") : undefined;
    if (reason === null) return;
    try {
      await api(`/api/orders/${ref}/move`, { action, reason, name });
      setHistory(undefined);
      load();
    } catch (e) {
      alert((e as Error).message);
    }
  }

  async function showHistory(ref: string) {
    setHistory({ ref, rows: await api(`/api/orders/${ref}/history`) });
  }

  const shown = topOnly
  ? orders.filter((o) => o.rank > 0).sort((a, b) => a.rank - b.rank)
  : orders.filter((o) => (!stage || o.stage === stage) && (!flag || o.flag === flag));

  return (
    <>
      <Filters name={name} stage={stage} flag={flag}
        setName={setName} setStage={setStage} setFlag={setFlag} />
      <button onClick={() => setTopOnly(!topOnly)}>
            {topOnly ? "Show all orders" : "Which 10 today?"}
      </button>
      {history && (
        <HistoryCard reference={history.ref} rows={history.rows}
          onClose={() => setHistory(undefined)} />
      )}
      <div className="card">
        <table>
          <thead>
            <tr><th>Order</th><th>Service</th><th>Stage</th><th>Due</th><th>Flag</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {shown.map((o) => (
              <OrderRow key={o.reference} order={o} onMove={move} onHistory={showHistory} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}