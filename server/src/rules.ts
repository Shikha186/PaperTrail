export const STAGES = ["RECEIVED", "DOCS_CHECKED", "SUBMITTED", "ISSUED", "DELIVERED"];

export type State = {
  stage: string;
  heldFrom: string | null;
  holdReason: string | null;
};

export type Action = "NEXT" | "HOLD" | "RESUME";

export function applyMove(order: State, action: Action, reason?: unknown): State {
  const { stage, heldFrom } = order;

  if (action === "NEXT") {
    const i = STAGES.indexOf(stage);
    if (i === -1 || i === STAGES.length - 1) {
      throw new Error("This order cannot move to a next stage");
    }
    return { stage: STAGES[i + 1], heldFrom: null, holdReason: null };
  }

  if (action === "HOLD") {
    if (!STAGES.includes(stage) || stage === "DELIVERED") {
      throw new Error("This order cannot be put on hold");
    }
    if (typeof reason !== "string" || !reason.trim()) {
      throw new Error("A reason is required");
    }
    return { stage: "ON_HOLD", heldFrom: stage, holdReason: reason.trim() };
  }

  if (action === "RESUME") {
    if (stage !== "ON_HOLD" || !heldFrom) {
      throw new Error("This order is not on hold");
    }
    return { stage: heldFrom, heldFrom: null, holdReason: null };
  }

  throw new Error("Unknown action");
}