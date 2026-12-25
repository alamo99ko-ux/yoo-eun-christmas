import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Instagram, Link2, PlaySquare, X } from 'lucide-react';
import {
  DEFAULT_SOCIAL_LINKS,
  FEATURED_SOCIAL_LINKS,
  SOCIAL_HANDLES,
  STORAGE_KEYS,
} from '../config/siteConfig';
import { SocialLinksConfig } from '../types/keepsake';

function sanitizeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function SocialLinksSection() {
  const [links, setLinks] = useState<SocialLinksConfig>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.socialLinks);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            youtubeShortsUrl:
              typeof parsed.youtubeShortsUrl === 'string' ? parsed.youtubeShortsUrl : '',
            instagramUrl: typeof parsed.instagramUrl === 'string' ? parsed.instagramUrl : '',
          };
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_SOCIAL_LINKS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draftYoutube, setDraftYoutube] = useState('');
  const [draftInstagram, setDraftInstagram] = useState('');
  const [modalNotice, setModalNotice] = useState<string | null>(null);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.socialLinks, JSON.stringify(links));
    } catch {
      // Ignore storage write errors
    }
  }, [links]);

  const safeYoutubeUrl = sanitizeExternalUrl(links.youtubeShortsUrl);
  const safeInstagramUrl = sanitizeExternalUrl(links.instagramUrl);

  const openModal = (notice?: string) => {
    setDraftYoutube(links.youtubeShortsUrl);
    setDraftInstagram(links.instagramUrl);
    setModalNotice(notice || null);
    setChannelNotice(null);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen]);

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ytTrimmed = draftYoutube.trim();
    const igTrimmed = draftInstagram.trim();

    if (ytTrimmed && !sanitizeExternalUrl(ytTrimmed)) {
      setModalNotice('YouTube 주소는 https://로 시작하는 올바른 URL이어야 합니다.');
      return;
    }
    if (igTrimmed && !sanitizeExternalUrl(igTrimmed)) {
      setModalNotice('Instagram 주소는 https://로 시작하는 올바른 URL이어야 합니다.');
      return;
    }

    setLinks({
      youtubeShortsUrl: ytTrimmed,
      instagramUrl: igTrimmed,
    });
    setIsModalOpen(false);
    setChannelNotice('채널 링크가 이 브라우저에 저장되었습니다.');
  };

  return (
    <section
      id="channels"
      aria-labelledby="channels-heading"
      className="border-t border-[var(--color-sand)] bg-[var(--color-pine)] text-[var(--color-cream)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.14em] text-[var(--color-gold-soft)]">
            함께 보는 겨울 기록
          </p>
          <h2
            id="channels-heading"
            className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--color-cream)] sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            유은이의 더 많은 크리스마스 이야기
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed break-keep text-[var(--color-cream)]/80">
            영상과 사진으로 담은 소중한 순간들을 새 채널 YouTube {SOCIAL_HANDLES.youtube}와
            Instagram {SOCIAL_HANDLES.instagram}에서도 만나보세요.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
            {safeYoutubeUrl ? (
              <a
                href={safeYoutubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[var(--color-berry)] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[var(--color-berry-dark)] whitespace-nowrap"
              >
                <PlaySquare className="h-5 w-5" aria-hidden="true" />
                <span>YouTube {SOCIAL_HANDLES.youtube}</span>
                <ArrowUpRight className="h-4 w-4 opacity-90" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openModal('YouTube Shorts 채널 주소를 입력하면 바로 연결됩니다.')}
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[var(--color-berry)] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[var(--color-berry-dark)] cursor-pointer whitespace-nowrap"
              >
                <PlaySquare className="h-5 w-5" aria-hidden="true" />
                <span>YouTube {SOCIAL_HANDLES.youtube}</span>
                <ArrowUpRight className="h-4 w-4 opacity-90" aria-hidden="true" />
              </button>
            )}

            {safeInstagramUrl ? (
              <a
                href={safeInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl border border-[var(--color-cream)]/35 bg-[var(--color-pine-soft)]/55 px-7 py-3.5 text-[15px] font-semibold text-[var(--color-cream)] transition-colors hover:border-[var(--color-gold-soft)] hover:bg-[var(--color-pine-soft)] whitespace-nowrap"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
                <span>Instagram {SOCIAL_HANDLES.instagram}</span>
                <ArrowUpRight className="h-4 w-4 opacity-90" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openModal('Instagram 프로필 주소를 입력하면 바로 연결됩니다.')}
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl border border-[var(--color-cream)]/35 bg-[var(--color-pine-soft)]/55 px-7 py-3.5 text-[15px] font-semibold text-[var(--color-cream)] transition-colors hover:border-[var(--color-gold-soft)] hover:bg-[var(--color-pine-soft)] cursor-pointer whitespace-nowrap"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
                <span>Instagram {SOCIAL_HANDLES.instagram}</span>
                <ArrowUpRight className="h-4 w-4 opacity-90" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* 새 채널 @skyalamo에 올린 크리스마스 영상·사진 바로 가기 */}
          <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
            {(['youtube', 'instagram'] as const).map((platform) => {
              const isYoutube = platform === 'youtube';
              const handle = isYoutube ? SOCIAL_HANDLES.youtube : SOCIAL_HANDLES.instagram;
              const channelUrl = isYoutube ? safeYoutubeUrl : safeInstagramUrl;
              const items = FEATURED_SOCIAL_LINKS.filter((link) => link.platform === platform);

              return (
                <div
                  key={platform}
                  className="rounded-2xl border border-[var(--color-cream)]/15 bg-[var(--color-pine-soft)]/40 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-cream)]">
                      {isYoutube ? (
                        <PlaySquare className="h-4 w-4 text-[var(--color-gold-soft)]" aria-hidden="true" />
                      ) : (
                        <Instagram className="h-4 w-4 text-[var(--color-gold-soft)]" aria-hidden="true" />
                      )}
                      {isYoutube ? 'YouTube' : 'Instagram'}
                    </span>
                    {channelUrl && (
                      <a
                        href={channelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap text-xs font-semibold text-[var(--color-gold-soft)] underline-offset-4 hover:text-[var(--color-cream)] hover:underline"
                      >
                        {handle}
                      </a>
                    )}
                  </div>

                  <ul className="mt-2.5 space-y-1">
                    {items.map((link) => (
                      <li key={link.id}>
                        <a
                          href={sanitizeExternalUrl(link.url) ?? undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group -mx-2 flex items-start justify-between gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--color-cream)]/10"
                        >
                          <span className="min-w-0">
                            <span className="block text-[11px] text-[var(--color-gold-soft)]/90">
                              {link.tag}
                            </span>
                            <span className="block text-[13px] leading-snug break-keep text-[var(--color-cream)]/90">
                              {link.title}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="mt-0.5 h-4 w-4 shrink-0 opacity-75 transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => openModal()}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[var(--color-gold-soft)] underline-offset-4 transition-colors hover:text-[var(--color-cream)] hover:underline cursor-pointer"
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>링크 URL 설정 · 변경</span>
            </button>

            {channelNotice && (
              <p role="status" className="text-xs text-[var(--color-gold-soft)]">
                {channelNotice}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* URL Configuration Modal */}
      {isModalOpen && (
        <div
          className="animate-modal-fade fixed inset-0 z-50 flex items-end justify-center bg-[var(--color-pine-deep)]/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="channel-modal-title"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="animate-modal-scale w-full max-w-md rounded-t-3xl bg-[var(--color-ivory)] p-6 text-[var(--color-ink)] border border-[var(--color-sand)] sm:rounded-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="channel-modal-title"
                  className="font-display text-xl font-bold text-[var(--color-ink)]"
                >
                  채널 링크 URL 연결
                </h3>
                <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                  추후 공개할 영상·사진 채널 주소를 입력해 두세요.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="닫기"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-muted)] hover:bg-[var(--color-sand)]/50 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {modalNotice && (
              <p className="mt-4 rounded-lg bg-[var(--color-cream)] px-3.5 py-2.5 text-sm text-[var(--color-berry)] border border-[var(--color-sand)]">
                {modalNotice}
              </p>
            )}

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="youtube-url"
                  className="block text-sm font-medium text-[var(--color-ink)]"
                >
                  YouTube 채널 URL
                </label>
                <input
                  id="youtube-url"
                  type="url"
                  value={draftYoutube}
                  onChange={(e) => setDraftYoutube(e.target.value)}
                  placeholder="https://www.youtube.com/@skyalamo"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[var(--color-sand)] bg-[var(--color-cream)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus-visible:border-[var(--color-pine)] focus-visible:outline-2 focus-visible:outline-[var(--color-pine)]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="instagram-url"
                  className="block text-sm font-medium text-[var(--color-ink)]"
                >
                  Instagram 프로필 URL
                </label>
                <input
                  id="instagram-url"
                  type="url"
                  value={draftInstagram}
                  onChange={(e) => setDraftInstagram(e.target.value)}
                  placeholder="https://www.instagram.com/skyalamo/"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[var(--color-sand)] bg-[var(--color-cream)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus-visible:border-[var(--color-pine)] focus-visible:outline-2 focus-visible:outline-[var(--color-pine)]/30"
                />
              </div>

              <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                저장된 주소는 현재 브라우저에만 보관되며, 코드의{' '}
                <code className="font-mono text-[11px] text-[var(--color-ink)]">
                  src/config/siteConfig.ts
                </code>{' '}
                파일에서도 기본값을 바꿀 수 있습니다.
              </p>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[44px] rounded-xl px-4 text-sm font-medium text-[var(--color-ink-muted)] hover:bg-[var(--color-sand)]/50 cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-xl bg-[var(--color-pine)] px-5 text-sm font-semibold text-[var(--color-cream)] hover:bg-[var(--color-pine-soft)] cursor-pointer"
                >
                  저장하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
