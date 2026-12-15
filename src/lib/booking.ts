import { z } from "zod";

/** Booking rules: every day of the week, 9am–6pm Hong Kong time (UTC+8, no daylight saving). */
export const BOOKING = {
  timeZone: "Asia/Hong_Kong",
  offsetMinutes: 8 * 60,
  startHour: 9,
  endHour: 18,
  slotMinutes: 30,
  minNoticeMinutes: 120,
  daysAhead: 14,
} as const;

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export type BusyRange = { start: number; end: number };

/** The Hong Kong calendar date (YYYY-MM-DD) of an instant. */
export function hongKongDate(ms: number): string {
  return new Date(ms + BOOKING.offsetMinutes * MINUTE).toISOString().slice(0, 10);
}

/** The Hong Kong dates clients may choose from, starting today. */
export function bookableDates(nowMs: number): string[] {
  return Array.from({ length: BOOKING.daysAhead }, (_, index) => hongKongDate(nowMs + index * DAY));
}

/** The instant of midnight (Hong Kong time) on a date, or null for a malformed date. */
export function hongKongMidnight(date: string): number | null {
  const match = DATE_PATTERN.exec(date);
  if (!match) return null;
  const utc = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (new Date(utc).toISOString().slice(0, 10) !== date) return null;
  return utc - BOOKING.offsetMinutes * MINUTE;
}

/** Every slot start of a date, regardless of whether it is still free. */
export function daySlots(date: string): number[] {
  const midnight = hongKongMidnight(date);
  if (midnight === null) return [];
  const slots: number[] = [];
  for (
    let minutes = BOOKING.startHour * 60;
    minutes + BOOKING.slotMinutes <= BOOKING.endHour * 60;
    minutes += BOOKING.slotMinutes
  ) {
    slots.push(midnight + minutes * MINUTE);
  }
  return slots;
}

/** Slot starts on a date that are far enough ahead and do not overlap a busy range. */
export function availableSlots(date: string, busy: BusyRange[], nowMs: number): number[] {
  if (!bookableDates(nowMs).includes(date)) return [];
  const earliest = nowMs + BOOKING.minNoticeMinutes * MINUTE;
  return daySlots(date).filter((start) => {
    if (start < earliest) return false;
    const end = start + BOOKING.slotMinutes * MINUTE;
    return !busy.some((range) => range.start < end && range.end > start);
  });
}

/** Whether an instant is one of the offered slot starts (ignoring the calendar's busy times). */
export function isOfferedSlot(startMs: number, nowMs: number): boolean {
  return availableSlots(hongKongDate(startMs), [], nowMs).includes(startMs);
}

export const availabilityInput = z.object({ date: z.string().regex(DATE_PATTERN) });

export const bookingInput = z.object({
  start: z.number().int(),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  topic: z.string().trim().max(600),
  website: z.string().max(200),
});

export type BookingInput = z.infer<typeof bookingInput>;

export type AvailabilityResult = { slots: number[]; error: boolean };

export type BookingResult =
  | { ok: true; start: number; meetLink: string | null }
  | { ok: false; reason: "taken" | "unavailable" };
