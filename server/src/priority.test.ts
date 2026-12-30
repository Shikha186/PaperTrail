import { test, expect } from "vitest";
import { topTen } from "./priority";

const o = (reference: string, due: string, stage = "RECEIVED", neededBy: string | null = null) =>
  ({ reference, due, stage, neededBy, receivedOn: "2027-01-04" });

test("uses the earlier deadline and skips delivered orders", () => {
  const list = [o("A", "2027-01-12"), o("B", "2027-01-20", "RECEIVED", "2027-01-11"),
    o("C", "2027-01-01", "DELIVERED")];
  expect(topTen(list)).toEqual(["B", "A"]);
});