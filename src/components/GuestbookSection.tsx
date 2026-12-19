import { FormEvent, useEffect, useState } from 'react';
import { Heart, Send, Trash2 } from 'lucide-react';
import { BLESSING_QUOTE, INITIAL_GUESTBOOK, STORAGE_KEYS } from '../config/siteConfig';
import { GuestbookEntry, RelationGroup } from '../types/keepsake';

const RELATION_OPTIONS: RelationGroup[] = ['가족', '친지', '이모·삼촌', '친구'];

interface GuestbookApiResponse {
  ok?: boolean;
  entries?: GuestbookEntry[];
  blessCount?: number;
  entry?: GuestbookEntry;
  error?: string;
}

function readCachedEntries(): GuestbookEntry[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.guestbook);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_GUESTBOOK;
}

function readCachedBlessCount(): number {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.blessCount);
    if (saved) {
      const num = Number(saved);
      if (Number.isFinite(num) && num >= 0) return num;
    }
  } catch {
    // Ignore storage read errors
  }
  return 12;
}

export function GuestbookSection() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => readCachedEntries());

  const [blessCount, setBlessCount] = useState<number>(() => readCachedBlessCount());

  const [blessSent, setBlessSent] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.blessSent) === '1';
    } catch {
      return false;
    }
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBlessing, setIsBlessing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [blessError, setBlessError] = useState<string | null>(null);
  const [heartAnimate, setHeartAnimate] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState<RelationGroup>('가족');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  // 서버(D1)에서 방명록 목록과 축복 카운트를 불러옵니다.
  useEffect(() => {
    let cancelled = false;

    const loadGuestbook = async () => {
      try {
        const response = await fetch('/api/guestbook', { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = (await response.json()) as GuestbookApiResponse;
        if (cancelled) return;
        if (Array.isArray(data.entries)) {
          setEntries(data.entries);
        }
        if (typeof data.blessCount === 'number' && Number.isFinite(data.blessCount)) {
          setBlessCount(Math.max(0, data.blessCount));
        }
      } catch {
        // 서버에 닿지 못하면 캐시된 목록을 그대로 보여 줍니다.
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void loadGuestbook();
    return () => {
      cancelled = true;
    };
  }, []);

  // 오프라인 대비 캐시만 보조로 유지합니다. 실제 데이터의 원본은 서버입니다.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.guestbook, JSON.stringify(entries));
    } catch {
      // Ignore storage write errors
    }
  }, [entries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.blessCount, String(blessCount));
      window.localStorage.setItem(STORAGE_KEYS.blessSent, blessSent ? '1' : '0');
    } catch {
      // Ignore storage write errors
    }
  }, [blessCount, blessSent]);

  const handleToggleBless = async () => {
    if (isBlessing) return;
    const next = !blessSent;
    setIsBlessing(true);
    setBlessError(null);

    try {
      const response = await fetch('/api/bless', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delta: next ? 1 : -1 }),
      });
      const data = (await response.json().catch(() => ({}))) as GuestbookApiResponse;
      if (!response.ok || !data.ok || typeof data.blessCount !== 'number') {
        throw new Error('Bless request failed');
      }
      setBlessSent(next);
      setBlessCount(Math.max(0, data.blessCount));
      if (next) {
        setHeartAnimate(true);
        window.setTimeout(() => setHeartAnimate(false), 360);
      }
    } catch {
      setBlessError('축복 마음을 전하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsBlessing(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormNotice({ type: 'error', text: '성함이나 호칭을 입력해 주세요.' });
      return;
    }
    if (trimmedMessage.length < 4) {
      setFormNotice({ type: 'error', text: '축하 메시지를 조금 더 따뜻하게 적어 주세요.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          relation,
          message: trimmedMessage,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as GuestbookApiResponse;
      if (!response.ok || !data.ok || !data.entry) {
        throw new Error(data.error || '메시지를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      }

      const savedEntry = data.entry;
      setEntries((prev) => [savedEntry, ...prev.filter((item) => item.id !== savedEntry.id)]);
      setName('');
      setMessage('');
      setFormNotice({ type: 'success', text: '소중한 축하 메시지가 모두에게 공유되었습니다.' });
    } catch (error) {
      const detail =
        error instanceof Error && error.message && !error.message.startsWith('Failed')
          ? error.message
          : '메시지를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.';
      setFormNotice({ type: 'error', text: detail });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (deletingId) return;
    setDeletingId(id);
    try {
      const response = await fetch(`/api/guestbook?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = (await response.json().catch(() => ({}))) as GuestbookApiResponse;
      if (!response.ok || !data.ok) {
        throw new Error(data.error || '메시지를 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      }
      setEntries((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      const detail =
        error instanceof Error && error.message && !error.message.startsWith('Failed')
          ? error.message
          : '메시지를 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.';
      setFormNotice({ type: 'error', text: detail });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      id="guestbook"
      aria-labelledby="blessing-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Wish & Blessing Letter Card */}
      <div className="mx-auto max-w-3xl rounded-2xl bg-[var(--color-ivory)] border border-[var(--color-gold-soft)] p-7 sm:p-12 text-center">
        <p className="text-xs font-medium tracking-[0.14em] text-[var(--color-gold)]">
          소망과 축복의 편지
        </p>
        <div
          className="mx-auto mt-4 h-px w-12 bg-[var(--color-gold-soft)]"
          aria-hidden="true"
        />

        <h2
          id="blessing-heading"
          className="mt-7 font-display text-2xl font-bold leading-relaxed text-[var(--color-ink)] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          “{BLESSING_QUOTE}”
        </h2>

        <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
          첫 번째 겨울의 따뜻한 기억이 평생 유은이를 지켜주는 포근한 등불이 되기를 온 마음으로 바랍니다.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleToggleBless}
            disabled={isBlessing}
            aria-pressed={blessSent}
            aria-busy={isBlessing}
            className={`inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap disabled:cursor-wait disabled:opacity-70 ${
              blessSent
                ? 'bg-[var(--color-berry)] text-white hover:bg-[var(--color-berry-dark)]'
                : 'border border-[var(--color-berry)] bg-transparent text-[var(--color-berry)] hover:bg-[var(--color-berry)]/8'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${blessSent ? 'fill-current' : ''} ${
                heartAnimate ? 'animate-heart-pop' : ''
              }`}
              aria-hidden="true"
            />
            <span>{blessSent ? '따뜻한 마음을 보냈습니다' : '마음으로 축복 보내기'}</span>
            <span className="font-num text-base tabular-nums">{blessCount}</span>
          </button>
        </div>

        {blessError && (
          <p role="status" className="mt-3 text-sm text-[var(--color-berry)]">
            {blessError}
          </p>
        )}
      </div>

      {/* Guestbook Form & Messages Split */}
      <div className="mt-16 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        <div className="rounded-2xl border border-[var(--color-sand)] bg-[var(--color-ivory)] p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-[var(--color-ink)]">
            축하 메시지 남기기
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
            유은이의 첫 번째 크리스마스를 축하하는 따뜻한 한마디를 남겨 주세요. 남기신 축하 글은 모든 분들과 함께 볼 수 있습니다.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label
                htmlFor="guest-name"
                className="block text-sm font-medium text-[var(--color-ink)]"
              >
                이름 또는 호칭
              </label>
              <input
                id="guest-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formNotice) setFormNotice(null);
                }}
                maxLength={24}
                placeholder="예: 할머니, 이모, 지민 언니"
                className="mt-2 h-12 w-full rounded-xl border border-[var(--color-sand)] bg-[var(--color-cream)] px-4 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus-visible:border-[var(--color-pine)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--color-pine)]/30"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[var(--color-ink)]">관계</span>
              <div
                className="mt-2 grid grid-cols-4 gap-1 rounded-xl bg-[var(--color-cream)] p-1 border border-[var(--color-sand)]"
                role="radiogroup"
                aria-label="관계 선택"
              >
                {RELATION_OPTIONS.map((option) => {
                  const active = relation === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setRelation(option)}
                      className={`min-h-[40px] rounded-lg px-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[var(--color-pine)] text-[var(--color-cream)]'
                          : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="guest-message"
                className="block text-sm font-medium text-[var(--color-ink)]"
              >
                축하 메시지
              </label>
              <textarea
                id="guest-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (formNotice) setFormNotice(null);
                }}
                maxLength={280}
                placeholder="유은이가 건강하고 밝게 자라기를 바라는 마음을 적어 주세요."
                className="mt-2 w-full resize-none rounded-xl border border-[var(--color-sand)] bg-[var(--color-cream)] px-4 py-3 text-[15px] leading-relaxed text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus-visible:border-[var(--color-pine)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--color-pine)]/30"
              />
              <div className="mt-1 flex justify-end text-xs text-[var(--color-ink-muted)] tabular-nums">
                {message.length} / 280
              </div>
            </div>

            {formNotice && (
              <p
                role="status"
                className={`text-sm ${
                  formNotice.type === 'error'
                    ? 'text-[var(--color-berry)]'
                    : 'text-[var(--color-pine)] font-medium'
                }`}
              >
                {formNotice.text}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-berry)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-berry-dark)] active:scale-[0.99] cursor-pointer disabled:cursor-wait disabled:opacity-70"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{isSubmitting ? '저장 중...' : '축하 메시지 저장하기'}</span>
            </button>
          </form>
        </div>

        {/* Message List */}
        <div>
          <div className="flex items-baseline justify-between border-b border-[var(--color-sand)] pb-4">
            <h3 className="font-display text-2xl font-bold text-[var(--color-ink)]">
              축복 방명록
            </h3>
            <span className="text-sm text-[var(--color-ink-muted)] tabular-nums">
              총 {entries.length}개의 메시지
            </span>
          </div>

          {isLoading && entries.length === 0 ? (
            <p className="py-8 text-sm text-[var(--color-ink-muted)]">
              방명록을 불러오는 중입니다...
            </p>
          ) : (
            <ul className="divide-y divide-[var(--color-sand)]">
              {entries.map((entry) => (
                <li key={entry.id} className="py-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-semibold text-[var(--color-ink)]">{entry.name}</span>
                      <span className="text-[var(--color-sand)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[var(--color-pine)]">{entry.relation}</span>
                      <span className="text-[var(--color-sand)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                        {entry.createdAt}
                      </span>
                    </div>

                    {!entry.pinned && (
                      <button
                        type="button"
                        onClick={() => handleDelete(entry.id)}
                        disabled={deletingId !== null}
                        aria-label={`${entry.name}님의 메시지 삭제`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-berry)]/10 hover:text-[var(--color-berry)] cursor-pointer disabled:cursor-wait disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-muted)] whitespace-pre-wrap">
                    {entry.message}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
