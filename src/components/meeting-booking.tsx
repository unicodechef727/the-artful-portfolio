import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { BOOKING, bookableDates, type BookingResult } from "@/lib/booking";
import { bookMeeting, getAvailability } from "@/lib/booking.functions";

const dayName = new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "UTC" });
const dayNumber = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const fullDay = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const fieldClass =
  "w-full border-b border-input bg-transparent pb-2 text-base outline-none placeholder:text-muted-foreground focus:border-signal";
const labelClass = "font-mono text-xs uppercase tracking-widest text-muted-foreground";

function asUtcDate(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

export function MeetingBooking() {
  const queryClient = useQueryClient();
  const loadAvailability = useServerFn(getAvailability);
  const book = useServerFn(bookMeeting);

  // Dates and the visitor's time zone depend on the browser clock, so they are set after hydration.
  const [dates, setDates] = useState<string[]>([]);
  const [zone, setZone] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [website, setWebsite] = useState("");
  const [confirmed, setConfirmed] = useState<Extract<BookingResult, { ok: true }> | null>(null);

  useEffect(() => {
    const next = bookableDates(Date.now());
    setDates(next);
    setDate(next[0] ?? null);
    setZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  const availability = useQuery({
    queryKey: ["booking-availability", date],
    queryFn: () => loadAvailability({ data: { date: date ?? "" } }),
    enabled: date !== null,
    staleTime: 30_000,
  });

  const booking = useMutation({
    mutationFn: (input: { start: number }) =>
      book({ data: { start: input.start, name, email, topic, website } }),
    onSuccess: (result) => {
      void queryClient.invalidateQueries({ queryKey: ["booking-availability"] });
      if (result.ok) {
        setConfirmed(result);
      } else if (result.reason === "taken") {
        setSlot(null);
      }
    },
  });

  const formatTime = (ms: number) =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      ...(zone ? { timeZone: zone } : {}),
    }).format(ms);
  const formatMoment = (ms: number) =>
    new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      ...(zone ? { timeZone: zone } : {}),
    }).format(ms);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (slot === null || booking.isPending) return;
    booking.mutate({ start: slot });
  };

  const reset = () => {
    setConfirmed(null);
    setSlot(null);
    setTopic("");
    booking.reset();
  };

  if (confirmed) {
    return (
      <div className="mt-12 border border-border bg-card p-8 md:p-12" role="status">
        <p className={labelClass}>
          <span className="mr-2 inline-block size-2 rounded-full bg-signal align-middle" />
          Meeting booked
        </p>
        <h3 className="mt-4 font-display text-4xl md:text-5xl">{formatMoment(confirmed.start)}</h3>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          {BOOKING.slotMinutes} minutes with Ben{zone ? `, shown in your time (${zone})` : ""}. A calendar
          invitation is on its way to {email}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {confirmed.meetLink ? (
            <a
              href={confirmed.meetLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90"
            >
              Open meeting link ↗
            </a>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="rounded-sm border border-border px-6 py-3 font-medium hover:bg-secondary"
          >
            Book another time
          </button>
        </div>
      </div>
    );
  }

  const slots = availability.data?.slots ?? [];
  const failure = booking.data && !booking.data.ok ? booking.data.reason : booking.isError ? "unavailable" : null;

  return (
    <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="min-w-0 bg-background p-6 md:p-8">
        <h3 className={labelClass}>
          <span className="text-signal">1</span> · Pick a day
        </h3>
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7" role="group" aria-label="Choose a day">
          {dates.map((entry) => {
            const active = entry === date;
            return (
              <button
                key={entry}
                type="button"
                aria-pressed={active}
                aria-label={fullDay.format(asUtcDate(entry))}
                onClick={() => {
                  setDate(entry);
                  setSlot(null);
                  booking.reset();
                }}
                className={`flex min-h-16 flex-col items-center justify-center rounded-sm border px-1 py-2 transition-colors ${
                  active
                    ? "border-signal bg-secondary text-foreground"
                    : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <span className="font-mono text-[11px] uppercase tracking-widest">
                  {dayName.format(asUtcDate(entry))}
                </span>
                <span className="mt-1 text-sm font-medium">{dayNumber.format(asUtcDate(entry))}</span>
              </button>
            );
          })}
        </div>

        <h3 className={`${labelClass} mt-10`}>
          <span className="text-signal">2</span> · Pick a time
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {BOOKING.slotMinutes}-minute video calls, every day including weekends
          {zone ? ` · times shown in ${zone}` : ""}.
        </p>
        <div className="mt-4 min-h-24" aria-live="polite">
          {date === null || availability.isPending ? (
            <p className="text-sm text-muted-foreground">Loading available times…</p>
          ) : availability.isError || availability.data?.error ? (
            <p className="text-sm text-muted-foreground">
              Available times couldn't be loaded right now. Please try again in a moment.
            </p>
          ) : slots.length === 0 ? (
            <p className="text-sm text-muted-foreground">No free times left on this day — try another day.</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-4" role="group" aria-label="Choose a time">
              {slots.map((entry) => {
                const active = entry === slot;
                return (
                  <button
                    key={entry}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSlot(entry);
                      booking.reset();
                    }}
                    className={`min-h-11 rounded-sm border px-2 font-mono text-sm transition-colors ${
                      active
                        ? "border-signal bg-signal text-background"
                        : "border-border hover:border-signal hover:text-signal"
                    }`}
                  >
                    {formatTime(entry)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <form onSubmit={onSubmit} className="flex min-w-0 flex-col gap-6 bg-background p-6 md:p-8">
        <h3 className={labelClass}>
          <span className="text-signal">3</span> · Your details
        </h3>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Name</span>
          <input
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Email</span>
          <input
            required
            type="email"
            maxLength={160}
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>What would you like to discuss? (optional)</span>
          <textarea
            rows={3}
            maxLength={600}
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className={`${fieldClass} resize-none`}
          />
        </label>
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
          </label>
        </div>

        <div className="mt-auto">
          <p className="text-sm text-muted-foreground" role="status">
            {slot === null ? "Choose a day and time to continue." : `Selected: ${formatMoment(slot)}`}
          </p>
          {failure ? (
            <p className="mt-2 text-sm text-destructive" role="alert">
              {failure === "taken"
                ? "That time was just taken. Please pick another one."
                : "The meeting couldn't be booked right now. Please try again in a moment."}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={slot === null || booking.isPending}
            className="mt-4 w-full rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {booking.isPending ? "Booking…" : "Book meeting"}
          </button>
        </div>
      </form>
    </div>
  );
}
