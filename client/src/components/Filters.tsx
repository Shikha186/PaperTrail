import { label } from "../api";

type Props = {
  name: string; stage: string; flag: string;
  setName: (v: string) => void;
  setStage: (v: string) => void;
  setFlag: (v: string) => void;
};

export default function Filters({ name, stage, flag, setName, setStage, setFlag }: Props) {
  return (
    <div className="bar">
      <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <select value={stage} onChange={(e) => setStage(e.target.value)}>
        <option value="">All stages</option>
        {["RECEIVED", "DOCS_CHECKED", "SUBMITTED", "ISSUED", "DELIVERED", "ON_HOLD"]
          .map((s) => <option key={s} value={s}>{label(s)}</option>)}
      </select>
      <select value={flag} onChange={(e) => setFlag(e.target.value)}>
        <option value="">All flags</option>
        <option value="LATE">Late</option>
        <option value="AT_RISK">At risk</option>
      </select>
    </div>
  );
}