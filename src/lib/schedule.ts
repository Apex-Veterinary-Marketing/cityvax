// Pop-up clinic days stay on /schedule-and-locations for this many days after
// the clinic, then drop off (on Dec 29 the oldest day shown is Dec 24).
const KEEP_DAYS = 5;

/** True when a clinic day ("YYYY-MM-DD") is more than KEEP_DAYS before today in Houston. */
export function isExpired(day: string, now = new Date()): boolean {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return (Date.parse(today) - Date.parse(day)) / 86_400_000 > KEEP_DAYS;
}
