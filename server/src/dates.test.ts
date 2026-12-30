import { test, expect } from "vitest";
import { addWorkingDays } from "./dates";

test("skips weekends and starts counting the next day", () => {
  expect(addWorkingDays("2027-01-04", 10)).toBe("2027-01-18");
  expect(addWorkingDays("2027-01-02", 10)).toBe("2027-01-15"); // received Saturday
});