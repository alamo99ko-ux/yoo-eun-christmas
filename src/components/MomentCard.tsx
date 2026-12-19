import { useEffect, useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';
import { MomentItem } from '../types/keepsake';

interface MomentCardProps {
  moment: MomentItem;
  imageUrl: string;
  featured?: boolean;
  onOpen: (moment: MomentItem) => void;
}

export function MomentCard({ moment, imageUrl, featured = false, onOpen }: MomentCardProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--color-ivory)] border border-[var(--color-sand)] transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onOpen(moment)}
        className="relative block w-full overflow-hidden bg-[var(--color-pine)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-berry)] cursor-pointer"
        aria-label={`${moment.title} 사진 크게 보기`}
      >
        <div className={featured ? 'aspect-[4/3] w-full' : 'aspect-[4/3] w-full'}>
          {!imgError ? (
            <img
              src={imageUrl}
              alt={moment.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[var(--color-pine)] via-[var(--color-pine-soft)] to-[var(--color-pine-deep)] px-6 text-center text-[var(--color-cream)]">
              <Sparkles className="h-7 w-7 text-[var(--color-gold-soft)]" aria-hidden="true" />
              <span className="font-display text-lg font-bold">{moment.title}</span>
            </div>
          )}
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
            {moment.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{moment.shortTag}</span>
        </div>

        <h3
          className={`mt-2.5 font-display font-bold leading-snug text-[var(--color-ink)] ${
            featured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
          }`}
        >
          <button
            type="button"
            onClick={() => onOpen(moment)}
            className="text-left transition-colors duration-150 hover:text-[var(--color-berry)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-berry)] cursor-pointer"
          >
            {moment.title}
          </button>
        </h3>

        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
          {moment.blessing}
        </p>

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => onOpen(moment)}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--color-berry)] underline-offset-4 transition-colors hover:text-[var(--color-berry-dark)] hover:underline cursor-pointer"
          >
            <span>자세히 보기</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  );
}
