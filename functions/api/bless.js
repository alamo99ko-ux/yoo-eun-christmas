// Cloudflare Pages Functions: /api/bless
// POST /api/bless  (body: { delta: 1 | -1 }) -> { ok: true, blessCount }

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

async function ensureStatsTable(db) {
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS stats (
        key TEXT PRIMARY KEY,
        value INTEGER NOT NULL DEFAULT 0
      )`
    ),
    db.prepare(`INSERT OR IGNORE INTO stats (key, value) VALUES ('bless_count', 12)`),
  ]);
}

export async function onRequestPost(context) {
  const db = context.env.DB;
  if (!db) {
    return jsonResponse({ ok: false, error: 'DB binding is not configured.' }, 500);
  }

  let body;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ ok: false, error: '요청 형식이 올바르지 않습니다.' }, 400);
  }

  const delta = body?.delta === 1 || body?.delta === -1 ? body.delta : null;
  if (delta === null) {
    return jsonResponse({ ok: false, error: 'delta는 1 또는 -1만 사용할 수 있습니다.' }, 400);
  }

  const applyDelta = async () => {
    await db
      .prepare(
        `UPDATE stats
            SET value = CASE WHEN value + ? < 0 THEN 0 ELSE value + ? END
          WHERE key = 'bless_count'`
      )
      .bind(delta, delta)
      .run();
    const row = await db
      .prepare(`SELECT value FROM stats WHERE key = 'bless_count'`)
      .first();
    return row ? Number(row.value) : 0;
  };

  try {
    let blessCount;
    try {
      blessCount = await applyDelta();
    } catch (error) {
      if (!/no such table/i.test(String(error && (error.message || error)))) {
        throw error;
      }
      await ensureStatsTable(db);
      blessCount = await applyDelta();
    }
    return jsonResponse({ ok: true, blessCount });
  } catch (error) {
    return jsonResponse(
      { ok: false, error: 'Failed to update blessing count.', detail: String(error && error.message) },
      500
    );
  }
}
