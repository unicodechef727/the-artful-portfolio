import { BOOKING, type BusyRange } from "./booking";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_calendar/calendar/v3";

async function calendarRequest(path: string, body: unknown): Promise<unknown> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const calendarKey = process.env["GOOGLE_CALENDAR_API_KEY"];
  if (!lovableKey) throw new Error("LOVABLE_API_KEY is not configured");
  if (!calendarKey) throw new Error("GOOGLE_CALENDAR_API_KEY is not configured");

  const response = await fetch(`${GATEWAY_URL}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": calendarKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`Calendar request failed [${response.status}]: ${errorBody}`);
    throw new Error(`Calendar request failed [${response.status}]: ${errorBody}`);
  }
  return response.json();
}

/** Busy time ranges on the owner's calendar between two instants. */
export async function fetchBusy(fromMs: number, toMs: number): Promise<BusyRange[]> {
  const data = (await calendarRequest("/freeBusy", {
    timeMin: new Date(fromMs).toISOString(),
    timeMax: new Date(toMs).toISOString(),
    items: [{ id: "primary" }],
  })) as { calendars?: Record<string, { busy?: { start: string; end: string }[]; errors?: unknown }> };

  const calendar = Object.values(data.calendars ?? {})[0];
  if (!calendar || calendar.errors) {
    console.error("Calendar availability lookup returned no usable calendar", JSON.stringify(data));
    throw new Error("Calendar availability lookup failed");
  }
  return (calendar.busy ?? []).map((range) => ({
    start: Date.parse(range.start),
    end: Date.parse(range.end),
  }));
}

/** Creates the meeting on the owner's calendar, with a video link, and invites the client. */
export async function createMeeting(input: {
  start: number;
  name: string;
  email: string;
  topic: string;
}): Promise<{ id: string; meetLink: string | null }> {
  const end = input.start + BOOKING.slotMinutes * 60_000;
  const description = [
    `Booked through the portfolio site by ${input.name} (${input.email}).`,
    input.topic ? `\nWhat they would like to discuss:\n${input.topic}` : "",
  ].join("");

  const event = (await calendarRequest("/calendars/primary/events?conferenceDataVersion=1&sendUpdates=all", {
    summary: `Meeting: ${input.name} × Ben Cheng`,
    description,
    start: { dateTime: new Date(input.start).toISOString(), timeZone: BOOKING.timeZone },
    end: { dateTime: new Date(end).toISOString(), timeZone: BOOKING.timeZone },
    attendees: [{ email: input.email, displayName: input.name }],
    conferenceData: {
      createRequest: {
        requestId: crypto.randomUUID(),
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 60 },
        { method: "popup", minutes: 10 },
      ],
    },
  })) as { id?: string; hangoutLink?: string };

  return { id: event.id ?? crypto.randomUUID(), meetLink: event.hangoutLink ?? null };
}

/** Emails the project's owner about a new booking; never throws, so a failed email keeps the booking. */
export async function notifyOwnerOfBooking(input: {
  id: string;
  start: number;
  name: string;
  email: string;
  topic: string;
  meetLink: string | null;
}): Promise<void> {
  const when = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: BOOKING.timeZone,
  }).format(input.start);
  const text = [
    `When: ${when} (Hong Kong time), ${BOOKING.slotMinutes} minutes`,
    `Client: ${input.name}`,
    `Client email: ${input.email}`,
    `Meeting link: ${input.meetLink ?? "not available - open the event in your calendar"}`,
    input.topic ? `\nWhat they would like to discuss:\n${input.topic}` : "",
    "\nThe meeting is already on your Google Calendar.",
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      { subject: "New meeting booked on your portfolio", text, replyTo: input.email },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `booking-${input.id}` },
    );
    console.log("owner notification", JSON.stringify(result));
  } catch (error) {
    console.error("owner notification failed", error);
  }
}
