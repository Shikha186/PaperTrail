import express from "express";
import { db } from "./db";
import { TODAY, addWorkingDays, getFlag } from "./dates";
import { applyMove } from "./rules";
import { topTen } from "./priority";

const TARGETS: Record<string, number> = { POLICE_CERT: 10, APOSTILLE: 7, FINGERPRINT: 3 };
const WORDS: Record<string, string> = {
  RECEIVED: "We have received your order.",
  DOCS_CHECKED: "We have checked your documents.",
  SUBMITTED: "Your application has been submitted.",
  ISSUED: "Your document has been issued and is awaiting delivery.",
  DELIVERED: "Your document has been delivered.",
  ON_HOLD: "Your order is paused. Please contact us.",
};

const app = express();
app.use(express.json());

const find = (ref: string) =>
  db.prepare("SELECT * FROM orders WHERE reference = ?").get(ref) as any;
const dueDate = (o: any) => addWorkingDays(o.receivedOn, TARGETS[o.service]);

app.get("/api/orders", (_req, res) => {
  const rows = (db.prepare("SELECT * FROM orders").all() as any[])
    .map((o) => ({ ...o, due: dueDate(o) }));
  const top = topTen(rows);
  res.json(rows.map((o) => ({
    ...o,
    flag: getFlag(o.due, o.stage),
    rank: top.indexOf(o.reference) + 1, // 0 = not in the top 10
    possibleDuplicate: rows.some((x) => x.reference !== o.reference &&
      x.email === o.email && x.service === o.service),
  })));
});

app.post("/api/orders/:ref/move", (req, res) => {
  const { action, reason, name } = req.body ?? {};
  const order = find(String(req.params.ref));
  if (!order) return res.status(404).json({ error: "Order not found" });
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Your name is required" });
  }
  try {
    const next = applyMove(order, action, reason);
    const note = next.holdReason ? ` (${next.holdReason})` : "";
    db.transaction(() => {
      db.prepare(`UPDATE orders SET stage = ?, heldFrom = ?, holdReason = ?,
        stageSince = ? WHERE reference = ?`)
        .run(next.stage, next.heldFrom, next.holdReason, TODAY, order.reference);
      db.prepare(`INSERT INTO history (reference, change, changedBy, changedAt)
        VALUES (?, ?, ?, ?)`)
        .run(order.reference, `${order.stage} -> ${next.stage}${note}`,
          name.trim(), TODAY + "T" + new Date().toISOString().slice(11));
    })();
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});

app.get("/api/orders/:ref/history", (req, res) => {
  res.json(db.prepare("SELECT * FROM history WHERE reference = ? ORDER BY id")
    .all(String(req.params.ref)));
});

app.post("/api/status", (req, res) => {
  const { reference, email } = req.body ?? {};
  const o = find(String(reference).trim().toUpperCase());
  if (!o || o.email !== String(email).trim().toLowerCase()) {
    return res.status(404).json({ error: "No order matches those details" });
  }
  const due = dueDate(o);
  res.json({
    reference: o.reference,
    message: WORDS[o.stage] + (due < TODAY && o.stage !== "DELIVERED"
  ? " It is taking longer than expected. We are sorry for the delay."
  : ""),
    expected: o.stage === "DELIVERED" || o.stage === "ON_HOLD" || due < TODAY ? null : due,
  });
});

app.listen(3001, () => console.log("API on http://localhost:3001"));