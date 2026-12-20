import { useEffect, useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';
import { MomentItem } from '../types/keepsake';

interface MomentCardProps {
  moment: MomentItem;
  imageUrl: string;
  onOpen: (moment: MomentItem) => void;
}

export function MomentCard({ moment, imageUrl, onOpen }: MomentCardProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-[var(--color-ivory)] border border-[var(--color-sand)] transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onOpen(moment)}
        className="relative block w-full overflow-hidden bg-[var(--color-pine)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-berry)] cursor-pointer"
        aria-label={`${moment.title} 사진 크게 보기`}
      >
        <div className="aspect-square w-full">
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
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--color-pine)] via-[var(--color-pine-soft)] to-[var(--color-pine-deep)] px-3 text-center text-[var(--color-cream)]">
              <Sparkles className="h-5 w-5 text-[var(--color-gold-soft)]" aria-hidden="true" />
              <span className="font-display text-xs font-bold leading-snug">{moment.title}</span>
            </div>
          )}
        </div>

        <span
          className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-pine-deep)]/75 text-[var(--color-cream)] backdrop-blur-sm opacity-90 transition-opacity duration-200 group-hover:opacity-100"
          aria-hidden="true"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <div className="flex items-center gap-1.5 text-[10px] text-[var(--color-ink-muted)] sm:text-[11px]">
          <span className="font-num text-xs font-semibold tracking-wide text-[var(--color-gold)]">
            {moment.number}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{moment.shortTag}</span>
        </div>

        <h3 className="mt-1 font-display text-[13px] font-bold leading-snug text-[var(--color-ink)] break-keep sm:text-[15px]">
          <button
            type="button"
            onClick={() => onOpen(moment)}
            className="text-left transition-colors duration-150 hover:text-[var(--color-berry)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-berry)] cursor-pointer"
          >
            {moment.title}
          </button>
        </h3>

        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[var(--color-ink-muted)] sm:text-xs">
          {moment.blessing}
        </p>
      </div>
    </article>
  );
}
