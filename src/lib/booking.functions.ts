import { createServerFn } from "@tanstack/react-start";
import {
  BOOKING,
  availabilityInput,
  availableSlots,
  bookingInput,
  hongKongMidnight,
  isOfferedSlot,
  type AvailabilityResult,
  type BookingResult,
} from "./booking";
import { createMeeting, fetchBusy, notifyOwnerOfBooking } from "./booking.server";

const DAY = 24 * 60 * 60_000;

/** Free meeting times on one Hong Kong date. Returns start instants only, never calendar details. */
export const getAvailability = createServerFn({ method: "GET" })
  .inputValidator((data) => availabilityInput.parse(data))
  .handler(async ({ data }): Promise<AvailabilityResult> => {
    const midnight = hongKongMidnight(data.date);
    if (midnight === null) return { slots: [], error: false };
    try {
      const busy = await fetchBusy(midnight, midnight + DAY);
      return { slots: availableSlots(data.date, busy, Date.now()), error: false };
    } catch {
      return { slots: [], error: true };
    }
  });

/** Books a free slot: puts the meeting on the owner's calendar and invites the client. */
export const bookMeeting = createServerFn({ method: "POST" })
  .inputValidator((data) => bookingInput.parse(data))
  .handler(async ({ data }): Promise<BookingResult> => {
    // Hidden field real visitors never fill in; automated form fillers do.
    if (data.website !== "") return { ok: false, reason: "unavailable" };
    if (!isOfferedSlot(data.start, Date.now())) return { ok: false, reason: "taken" };
    try {
      const end = data.start + BOOKING.slotMinutes * 60_000;
      const busy = await fetchBusy(data.start, end);
      if (busy.some((range) => range.start < end && range.end > data.start)) {
        return { ok: false, reason: "taken" };
      }
      const { id, meetLink } = await createMeeting(data);
      await notifyOwnerOfBooking({ ...data, id, meetLink });
      return { ok: true, start: data.start, meetLink };
    } catch {
      return { ok: false, reason: "unavailable" };
    }
  });
