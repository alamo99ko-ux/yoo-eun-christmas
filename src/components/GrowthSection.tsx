import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import { GROWTH_MOMENTS, GROWTH_VIDEO } from '../config/siteConfig';

export function GrowthSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex !== null ? GROWTH_MOMENTS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((index) =>
          index === null ? index : (index - 1 + GROWTH_MOMENTS.length) % GROWTH_MOMENTS.length
        );
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((index) => (index === null ? index : (index + 1) % GROWTH_MOMENTS.length));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const showPrev = () => {
    setSelectedIndex((index) =>
      index === null ? index : (index - 1 + GROWTH_MOMENTS.length) % GROWTH_MOMENTS.length
    );
  };

  const showNext = () => {
    setSelectedIndex((index) => (index === null ? index : (index + 1) % GROWTH_MOMENTS.length));
  };

  return (
    <section
      id="growth"
      aria-labelledby="growth-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.14em] text-[var(--color-gold)]">
          무럭무럭 자라는 기록
        </p>
        <h2
          id="growth-heading"
          className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--color-ink)] break-keep sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          첫 이유식 &amp; 무럭무럭 자라는 순간
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
          유은이가 처음으로 이유식을 시작한 날의 설렘과, 나무 장난감을 만지며 신나게 놀던 순간을 담았습니다. 사진을 누르면 크게 볼 수 있어요.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:gap-8">
        {/* First-food photo grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {GROWTH_MOMENTS.map((item, index) => (
            <article
              key={item.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-sand)] bg-[var(--color-ivory)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${item.title} 사진 크게 보기`}
                className="relative block w-full overflow-hidden bg-[var(--color-pine)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-berry)] cursor-pointer"
              >
                <div className="aspect-[4/5] w-full">
                  <img
                    src={item.defaultImage}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <span
                  className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-pine-deep)]/75 text-[var(--color-cream)] backdrop-blur-sm opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                  <span className="font-num text-sm font-semibold tracking-wide text-[var(--color-gold)]">
                    {item.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.shortTag}</span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[var(--color-ink)] break-keep sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                  {item.caption}
                </p>

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--color-berry)] underline-offset-4 transition-colors hover:text-[var(--color-berry-dark)] hover:underline cursor-pointer"
                  >
                    <span>크게 보기</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Play video card */}
        <article className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-sand)] bg-[var(--color-ivory)] lg:sticky lg:top-20">
          <div className="flex justify-center bg-[var(--color-pine-deep)]">
            <video
              className="mx-auto aspect-[9/16] max-h-[600px] w-full max-w-[340px] object-contain"
              controls
              playsInline
              preload="metadata"
              poster={GROWTH_VIDEO.poster}
              aria-label={GROWTH_VIDEO.title}
            >
              <source src={GROWTH_VIDEO.src} type="video/mp4" />
              브라우저가 동영상을 재생할 수 없습니다.
            </video>
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
              <span
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-berry)]/10 text-[var(--color-berry)]"
                aria-hidden="true"
              >
                <Play className="h-3 w-3 fill-current" />
              </span>
              <span>{GROWTH_VIDEO.shortTag}</span>
            </div>

            <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-[var(--color-ink)] break-keep">
              {GROWTH_VIDEO.title}
            </h3>

            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              {GROWTH_VIDEO.caption}
            </p>
          </div>
        </article>
      </div>

      {/* Growth photo lightbox */}
      {selected && (
        <div
          className="animate-modal-fade fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-pine-deep)]/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="growth-lightbox-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="animate-modal-scale flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--color-sand)] bg-[var(--color-ivory)] sm:grid sm:grid-cols-[1.15fr_1fr]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative flex items-center justify-center bg-[var(--color-pine-deep)]">
              <img
                src={selected.defaultImage}
                alt={selected.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[55vh] w-full object-contain sm:max-h-[80vh]"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="이전 사진"
                className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-pine-deep)]/75 text-[var(--color-cream)] transition-colors hover:bg-[var(--color-pine)] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="다음 사진"
                className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-pine-deep)]/75 text-[var(--color-cream)] transition-colors hover:bg-[var(--color-pine)] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col overflow-y-auto p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                  <span className="font-num text-sm font-semibold text-[var(--color-gold)]">
                    {selected.number} / {String(GROWTH_MOMENTS.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selected.shortTag}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="닫기"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-sand)]/50 hover:text-[var(--color-ink)] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h2
                id="growth-lightbox-title"
                className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--color-ink)] break-keep"
                style={{ textWrap: 'balance' }}
              >
                {selected.title}
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                {selected.caption}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-[var(--color-sand)] pt-5">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)] cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>이전 사진</span>
                  </button>
                  <span className="font-num text-sm text-[var(--color-ink-muted)]">
                    {(selectedIndex ?? 0) + 1} / {GROWTH_MOMENTS.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)] cursor-pointer whitespace-nowrap"
                  >
                    <span>다음 사진</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
