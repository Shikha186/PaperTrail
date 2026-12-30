import { test, expect } from "vitest";
import { applyMove } from "./rules";

const order = (stage: string, heldFrom: string | null = null) =>
  ({ stage, heldFrom, holdReason: null });

test("moves only one step forward", () => {
  expect(applyMove(order("RECEIVED"), "NEXT").stage).toBe("DOCS_CHECKED");
});

test("rejects invalid moves", () => {
  expect(() => applyMove(order("DELIVERED"), "NEXT")).toThrow();
  expect(() => applyMove(order("DELIVERED"), "HOLD", "x")).toThrow();
  expect(() => applyMove(order("ON_HOLD", "RECEIVED"), "NEXT")).toThrow();
  expect(() => applyMove(order("RECEIVED"), "HOLD", "  ")).toThrow();
});

test("resume returns to the stage it left", () => {
  expect(applyMove(order("ON_HOLD", "SUBMITTED"), "RESUME").stage).toBe("SUBMITTED");
});