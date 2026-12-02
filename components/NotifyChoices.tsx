"use client";
import { useState } from "react";
import { api } from "@/lib/client/api";
import { useAppState } from "@/lib/client/useAppState";
import { NOTIFY_EVENTS, NOTIFY_LABELS, type NotifyEvent } from "@/lib/notify-prefs";

/** Pick which extra notifications you get. The door ringing for you always comes through, so it isn't listed as a choice. */
export function NotifyChoicesCard() {
  const { state, refresh } = useAppState();
  const [err, setErr] = useState("");
  if (!state) return null;
  const prefs = state.me.notify;

  const flip = async (k: NotifyEvent) => {
    setErr("");
    try {
      await api("/api/me", { method: "PATCH", body: { notify: { [k]: !prefs[k] } } });
      await refresh();
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <section className="panel" style={{ padding: "0.75rem 1rem 1rem" }} aria-labelledby="nc">
      <h3 id="nc" className="t-title" style={{ fontSize: "1.0625rem" }}>What to hear about</h3>
      <p className="t-muted" style={{ fontSize: "0.875rem", marginBottom: "0.25rem" }}>
        You'll always be notified when someone is at the door. These extras are silent and start off.
      </p>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {NOTIFY_EVENTS.map((k) => (
          <li key={k} style={{ borderTop: "1px solid var(--color-base-300)" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.625rem 0", cursor: "pointer", minHeight: "2.75rem" }}>
              <span style={{ flex: 1 }}>
                <strong style={{ display: "block", fontSize: "0.9375rem" }}>{NOTIFY_LABELS[k].title}</strong>
                <span className="t-muted" style={{ fontSize: "0.8125rem" }}>{NOTIFY_LABELS[k].hint}</span>
              </span>
              <span className="toggle-hit"><input type="checkbox" role="switch" className="toggle toggle-primary" checked={prefs[k]} onChange={() => flip(k)} aria-label={NOTIFY_LABELS[k].title} /></span>
            </label>
          </li>
        ))}
      </ul>
      {err && <p role="alert" style={{ color: "var(--color-error)", marginTop: "0.5rem" }}>{err}</p>}
    </section>
  );
}
