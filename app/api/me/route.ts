import { clearSessionCookie, HttpError, requireMe, route } from "@/lib/auth";
import { db } from "@/lib/db";
import { isNotifyEvent, readPrefs } from "@/lib/notify-prefs";
import { cleanName, isTime, readJson } from "@/lib/util";

export const dynamic = "force-dynamic";

export const PATCH = route(async (req: Request) => {
  const me = await requireMe();
  const b = await readJson(req);
  const q = await db();
  if (b.name !== undefined) await q("UPDATE users SET name = $2 WHERE id = $1", [me.id, cleanName(b.name)]);
  if ("quietStart" in b || "quietEnd" in b) {
    const s = b.quietStart || null;
    const e = b.quietEnd || null;
    if ((s && !isTime(s)) || (e && !isTime(e)) || (!!s !== !!e)) throw new HttpError(400, "Set both quiet-hours times (HH:MM), or clear both.");
    await q("UPDATE users SET quiet_start = $2, quiet_end = $3 WHERE id = $1", [me.id, s, e]);
  }
  if (b.notify !== undefined) {
    // { notify: { buzzed: true, ... } }: switch individual optional notifications on or off; anything else is ignored.
    const n = b.notify && typeof b.notify === "object" ? b.notify : {};
    const rows = await q("SELECT notify_prefs FROM users WHERE id = $1", [me.id]);
    const next = readPrefs(rows[0]?.notify_prefs);
    for (const [k, v] of Object.entries(n)) {
      if (!isNotifyEvent(k)) continue;
      if (typeof v !== "boolean") throw new HttpError(400, "Each notification is either on or off.");
      next[k] = v;
    }
    await q("UPDATE users SET notify_prefs = $2::jsonb WHERE id = $1", [me.id, JSON.stringify(next)]);
  }
  return Response.json({ ok: true });
});

/** Sign out this device. */
export const DELETE = route(async () => {
  const me = await requireMe();
  const q = await db();
  await q("UPDATE devices SET revoked_at = now(), push_sub = NULL WHERE id = $1", [me.deviceId]);
  await clearSessionCookie();
  return Response.json({ ok: true });
});
