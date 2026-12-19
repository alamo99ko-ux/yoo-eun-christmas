import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, RotateCcw, Sparkles, X } from 'lucide-react';
import { MomentItem } from '../types/keepsake';

interface LightboxModalProps {
  moment: MomentItem | null;
  imageUrl: string;
  hasCustomPhoto: boolean;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReplacePhoto: (momentId: string, dataUrl: string) => void;
  onResetPhoto: (momentId: string) => void;
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('파일을 읽지 못했습니다.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('이미지 형식을 확인해 주세요.'));
      img.onload = () => {
        const maxSide = 1280;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('이미지를 변환할 수 없습니다.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function LightboxModal({
  moment,
  imageUrl,
  hasCustomPhoto,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext,
  onReplacePhoto,
  onResetPhoto,
}: LightboxModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);

  useEffect(() => {
    setImgError(false);
    setUploadFeedback(null);
  }, [moment?.id, imageUrl]);

  useEffect(() => {
    if (!moment) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [moment, onClose, onPrev, onNext]);

  if (!moment) return null;

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadFeedback('이미지 파일(JPG, PNG 등)만 선택해 주세요.');
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onReplacePhoto(moment.id, dataUrl);
      setUploadFeedback('사진이 이 기기에 저장되었습니다.');
    } catch (error) {
      setUploadFeedback(
        error instanceof Error ? error.message : '사진을 불러오는 중 문제가 발생했습니다.'
      );
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div
      className="animate-modal-fade fixed inset-0 z-50 flex items-end justify-center bg-[var(--color-pine-deep)]/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-scale flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-[var(--color-ivory)] border border-[var(--color-sand)] sm:rounded-2xl lg:grid lg:grid-cols-[1.25fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex flex-col justify-center bg-[var(--color-pine-deep)]">
          <div className="aspect-[4/3] w-full overflow-hidden lg:h-full lg:aspect-auto lg:min-h-[420px]">
            {!imgError ? (
              <img
                src={imageUrl}
                alt={moment.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-[var(--color-cream)]">
                <Sparkles className="h-8 w-8 text-[var(--color-gold-soft)]" aria-hidden="true" />
                <span className="font-display text-lg font-bold">{moment.title}</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-pine-deep)]/80 text-[var(--color-cream)] transition-colors hover:bg-[var(--color-berry)] cursor-pointer lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onPrev}
            aria-label="이전 사진"
            className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-pine-deep)]/75 text-[var(--color-cream)] transition-colors hover:bg-[var(--color-pine)] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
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
                {moment.number} / {String(totalCount).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{moment.shortTag}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-sand)]/50 hover:text-[var(--color-ink)] cursor-pointer lg:inline-flex"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <h2
            id="lightbox-title"
            className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--color-ink)]"
            style={{ textWrap: 'balance' }}
          >
            {moment.title}
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-berry)] font-medium">
            “{moment.blessing}”
          </p>

          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
            {moment.storyNote}
          </p>

          <div className="mt-6 border-t border-[var(--color-sand)] pt-5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-sand)] bg-[var(--color-cream)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-gold)] cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="h-4 w-4 text-[var(--color-pine)]" aria-hidden="true" />
                <span>실제 사진으로 바꾸기</span>
              </button>

              {hasCustomPhoto && (
                <button
                  type="button"
                  onClick={() => {
                    onResetPhoto(moment.id);
                    setUploadFeedback('기본 사진으로 복원했습니다.');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-sand)]/50 hover:text-[var(--color-ink)] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>기본 복원</span>
                </button>
              )}
            </div>

            {uploadFeedback && (
              <p className="mt-2.5 text-xs text-[var(--color-pine)]">{uploadFeedback}</p>
            )}
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
              바꾼 사진은 서버에 올라가지 않고 현재 브라우저에만 안전하게 저장됩니다.
            </p>
          </div>

          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between border-t border-[var(--color-sand)] pt-5">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)] cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>이전 순간</span>
            </button>
            <span className="font-num text-sm text-[var(--color-ink-muted)]">
              {currentIndex + 1} / {totalCount}
            </span>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)] cursor-pointer whitespace-nowrap"
            >
              <span>다음 순간</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
