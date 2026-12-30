import { label, type Order } from "../api";

type Props = {
  order: Order;
  onMove: (ref: string, action: string) => void;
  onHistory: (ref: string) => void;
};

export default function OrderRow({ order: o, onMove, onHistory }: Props) {
  return (
    <tr>
      <td>{o.reference}<br />{o.customerName}
        {o.possibleDuplicate && <small> (possible duplicate)</small>}</td>
      <td>{label(o.service)}</td>
      <td>{label(o.stage)}
        {o.stage === "ON_HOLD" && <><br /><small>{o.holdReason ?? "Reason not recorded"}</small></>}</td>
      <td>{o.due}{o.neededBy && <><br /><small>needed {o.neededBy}</small></>}</td>
      <td>{o.flag !== "OK" && <span className={o.flag}>{label(o.flag)}</span>}</td>
      <td>
        {o.stage === "ON_HOLD" && <button onClick={() => onMove(o.reference, "RESUME")}>Resume</button>}
        {o.stage !== "ON_HOLD" && o.stage !== "DELIVERED" && <>
          <button onClick={() => onMove(o.reference, "NEXT")}>Next</button>
          <button onClick={() => onMove(o.reference, "HOLD")}>Hold</button>
        </>}
        <button onClick={() => onHistory(o.reference)}>History</button>
      </td>
    </tr>
  );
}