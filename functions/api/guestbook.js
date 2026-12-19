// Cloudflare Pages Functions: /api/guestbook
// GET    /api/guestbook          -> { entries, blessCount }
// POST   /api/guestbook          -> { ok: true, entry }  (body: { name, relation, message })
// DELETE /api/guestbook?id=...   -> { ok: true }          (pinned 항목은 삭제 불가)

const RELATION_OPTIONS = ['가족', '친지', '이모·삼촌', '친구'];

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

async function ensureSchema(db) {
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS guestbook (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        relation TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL,
        pinned INTEGER NOT NULL DEFAULT 0
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS stats (
        key TEXT PRIMARY KEY,
        value INTEGER NOT NULL DEFAULT 0
      )`
    ),
    db.prepare(`INSERT OR IGNORE INTO stats (key, value) VALUES ('bless_count', 12)`),
  ]);
}

function isMissingTableError(error) {
  const text = String(error && (error.message || error));
  return /no such table/i.test(text);
}

// 테이블이 아직 없으면 한 번 만들어 준 뒤 같은 작업을 다시 시도한다.
async function withSchema(db, operation) {
  try {
    return await operation();
  } catch (error) {
    if (!isMissingTableError(error)) {
      throw error;
    }
    await ensureSchema(db);
    return operation();
  }
}

function toEntry(row) {
  return {
    id: row.id,
    name: row.name,
    relation: row.relation,
    message: row.message,
    createdAt: row.created_at,
    pinned: Boolean(row.pinned),
  };
}

function formatKoreanDateKST(date = new Date()) {
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  return `${kst.getUTCFullYear()}년 ${kst.getUTCMonth() + 1}월 ${kst.getUTCDate()}일`;
}

async function readGuestbook(db) {
  const listResult = await db
    .prepare(
      `SELECT id, name, relation, message, created_at, pinned
         FROM guestbook
        ORDER BY pinned ASC, rowid DESC`
    )
    .all();
  const statsResult = await db
    .prepare(`SELECT value FROM stats WHERE key = 'bless_count'`)
    .first();
  return {
    entries: (listResult.results || []).map(toEntry),
    blessCount: statsResult ? Number(statsResult.value) : 0,
  };
}

export async function onRequestGet(context) {
  const db = context.env.DB;
  if (!db) {
    return jsonResponse({ ok: false, error: 'DB binding is not configured.' }, 500);
  }
  try {
    const { entries, blessCount } = await withSchema(db, () => readGuestbook(db));
    return jsonResponse({ entries, blessCount });
  } catch (error) {
    return jsonResponse(
      { ok: false, error: 'Failed to load guestbook.', detail: String(error && error.message) },
      500
    );
  }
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

  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const relation = typeof body?.relation === 'string' ? body.relation.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!name) {
    return jsonResponse({ ok: false, error: '성함이나 호칭을 입력해 주세요.' }, 400);
  }
  if (name.length > 24) {
    return jsonResponse({ ok: false, error: '이름은 24자 이내로 입력해 주세요.' }, 400);
  }
  if (!RELATION_OPTIONS.includes(relation)) {
    return jsonResponse({ ok: false, error: '관계를 선택해 주세요.' }, 400);
  }
  if (message.length < 4) {
    return jsonResponse({ ok: false, error: '축하 메시지를 조금 더 따뜻하게 적어 주세요.' }, 400);
  }
  if (message.length > 280) {
    return jsonResponse({ ok: false, error: '축하 메시지는 280자 이내로 입력해 주세요.' }, 400);
  }

  const entry = {
    id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    relation,
    message,
    createdAt: formatKoreanDateKST(),
    pinned: false,
  };

  try {
    await withSchema(db, () =>
      db
        .prepare(
          `INSERT INTO guestbook (id, name, relation, message, created_at, pinned)
           VALUES (?, ?, ?, ?, ?, 0)`
        )
        .bind(entry.id, entry.name, entry.relation, entry.message, entry.createdAt)
        .run()
    );
    return jsonResponse({ ok: true, entry }, 201);
  } catch (error) {
    return jsonResponse(
      { ok: false, error: 'Failed to save message.', detail: String(error && error.message) },
      500
    );
  }
}

export async function onRequestDelete(context) {
  const db = context.env.DB;
  if (!db) {
    return jsonResponse({ ok: false, error: 'DB binding is not configured.' }, 500);
  }

  const url = new URL(context.request.url);
  const id = (url.searchParams.get('id') || '').trim();
  if (!id) {
    return jsonResponse({ ok: false, error: '삭제할 메시지 id가 필요합니다.' }, 400);
  }

  try {
    const result = await withSchema(db, () =>
      db
        .prepare(`DELETE FROM guestbook WHERE id = ? AND pinned = 0`)
        .bind(id)
        .run()
    );
    const changes = result?.meta?.changes ?? 0;
    if (!changes) {
      const existing = await db
        .prepare(`SELECT pinned FROM guestbook WHERE id = ?`)
        .bind(id)
        .first();
      if (existing) {
        return jsonResponse({ ok: false, error: '고정된 메시지는 삭제할 수 없습니다.' }, 403);
      }
      return jsonResponse({ ok: false, error: '이미 삭제되었거나 없는 메시지입니다.' }, 404);
    }
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse(
      { ok: false, error: 'Failed to delete message.', detail: String(error && error.message) },
      500
    );
  }
}
