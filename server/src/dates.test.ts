import { test, expect } from "vitest";
import { addWorkingDays, getFlag, TODAY } from "./dates";

test("skips weekends and starts counting the next day", () => {
  expect(addWorkingDays("2027-01-04", 10)).toBe("2027-01-18");
  expect(addWorkingDays("2027-01-02", 10)).toBe("2027-01-15"); // received Saturday
});

test("flags late and at-risk orders", () => {
  expect(getFlag("2020-01-01", "SUBMITTED")).toBe("LATE");
  expect(getFlag(TODAY, "SUBMITTED")).toBe("AT_RISK");
  expect(getFlag(addWorkingDays(TODAY, 2), "SUBMITTED")).toBe("AT_RISK");
  expect(getFlag(addWorkingDays(TODAY, 3), "SUBMITTED")).toBe("OK");
  expect(getFlag("2020-01-01", "DELIVERED")).toBe("OK");
});