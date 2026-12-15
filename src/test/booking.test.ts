import { describe, expect, it } from "vitest";
import { availableSlots, bookableDates, daySlots, isOfferedSlot } from "@/lib/booking";

// Monday 4 January 2027, 08:00 in Hong Kong.
const NOW = Date.parse("2027-01-04T00:00:00Z");

describe("Meeting booking rules", () => {
  it("offers 30-minute slots from 9am to 6pm Hong Kong time", () => {
    const slots = daySlots("2027-01-06");
    expect(slots).toHaveLength(18);
    expect(new Date(slots[0] ?? 0).toISOString()).toBe("2027-01-06T01:00:00.000Z");
    expect(new Date(slots[17] ?? 0).toISOString()).toBe("2027-01-06T09:30:00.000Z");
  });

  it("is open every day of the week, weekends included", () => {
    const dates = bookableDates(NOW);
    expect(dates).toContain("2027-01-09"); // Saturday
    expect(dates).toContain("2027-01-10"); // Sunday
    expect(availableSlots("2027-01-09", [], NOW)).toHaveLength(18);
    expect(availableSlots("2027-01-10", [], NOW)).toHaveLength(18);
  });

  it("hides times that overlap something already on the calendar", () => {
    const busy = [
      { start: Date.parse("2027-01-06T02:15:00Z"), end: Date.parse("2027-01-06T03:00:00Z") },
    ];
    const slots = availableSlots("2027-01-06", busy, NOW).map((ms) => new Date(ms).toISOString());
    expect(slots).toHaveLength(16);
    expect(slots).not.toContain("2027-01-06T02:00:00.000Z");
    expect(slots).not.toContain("2027-01-06T02:30:00.000Z");
    expect(slots).toContain("2027-01-06T03:00:00.000Z");
  });

  it("does not offer times that have passed or start within two hours", () => {
    const slots = availableSlots("2027-01-04", [], NOW).map((ms) => new Date(ms).toISOString());
    expect(slots[0]).toBe("2027-01-04T02:00:00.000Z");
  });

  it("rejects times outside the offered slots", () => {
    expect(isOfferedSlot(Date.parse("2027-01-06T01:00:00Z"), NOW)).toBe(true);
    expect(isOfferedSlot(Date.parse("2027-01-06T01:10:00Z"), NOW)).toBe(false);
    expect(isOfferedSlot(Date.parse("2027-01-06T12:00:00Z"), NOW)).toBe(false);
    expect(isOfferedSlot(Date.parse("2027-03-01T01:00:00Z"), NOW)).toBe(false);
  });
});
