import { useState } from "react";
import { api } from "../api";

export default function StatusPage() {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");

  async function check() {
    try {
      const d = await api("/api/status", { reference, email });
      setResult(d.message + (d.expected ? ` Expected by ${d.expected}.` : ""));
    } catch (e) {
      setResult((e as Error).message);
    }
  }

  return (
    <div className="card">
      <h2>Where is my order?</h2>
      <div className="bar">
        <input placeholder="Order reference" value={reference} onChange={(e) => setReference(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={check}>Check</button>
      </div>
      <p className="result">{result}</p>
    </div>
  );
}