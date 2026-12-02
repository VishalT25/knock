/**
 * Which optional notifications a person wants. Everything here is OFF until they switch it on.
 * "Someone is at the door" and the escalated ring are not in this list on purpose: they always arrive.
 */
export const NOTIFY_EVENTS = ["buzzed", "fallback", "opened", "autoOpened", "left", "autoOn", "autoOff"] as const;
export type NotifyEvent = (typeof NOTIFY_EVENTS)[number];
export type NotifyPrefs = Record<NotifyEvent, boolean>;

export const NOTIFY_LABELS: Record<NotifyEvent, { title: string; hint: string }> = {
  buzzed: { title: "Door buzzed", hint: "When someone else is being rung instead of you." },
  fallback: { title: "Backup number called", hint: "When nobody opened the door and it's passed to the backup number." },
  opened: { title: "Opened by someone", hint: "When a person in the house opens the door." },
  autoOpened: { title: "Door auto-opened", hint: "When auto-open lets a visitor in." },
  left: { title: "Visitor left", hint: "When a visitor hangs up before anyone opens the door." },
  autoOn: { title: "Auto-open turned on", hint: "When someone turns auto-open on." },
  autoOff: { title: "Auto-open turned off", hint: "When someone cancels auto-open." },
};

/** Read stored prefs (jsonb, possibly a string, possibly empty) into a complete object. Missing or odd values mean off. */
export function readPrefs(raw: unknown): NotifyPrefs {
  let o: any = raw;
  if (typeof o === "string") { try { o = JSON.parse(o); } catch { o = {}; } }
  if (!o || typeof o !== "object") o = {};
  return Object.fromEntries(NOTIFY_EVENTS.map((e) => [e, o[e] === true])) as NotifyPrefs;
}

export const isNotifyEvent = (v: unknown): v is NotifyEvent => typeof v === "string" && (NOTIFY_EVENTS as readonly string[]).includes(v);
