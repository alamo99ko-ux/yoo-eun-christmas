import { ReactNode, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  MoreVertical,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { SITE_URL } from '../config/siteConfig';
import { AddToHomeGuide } from '../hooks/useAddToHome';

interface AddToHomeModalProps {
  guide: AddToHomeGuide;
  appName: string | null;
  onClose: () => void;
}

interface GuideStep {
  visual: ReactNode;
  text: ReactNode;
}

interface GuideContent {
  eyebrow: string;
  title: string;
  description: string;
  steps: GuideStep[];
  note?: string;
}

function StepBadge({ step }: { step: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-pine)] text-xs font-bold text-[var(--color-cream)]"
    >
      {step}
    </span>
  );
}

function IconChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--color-sand)] bg-[var(--color-cream)] text-[var(--color-pine)]">
      {children}
    </span>
  );
}

function buildGuideContent(guide: AddToHomeGuide, appName: string | null): GuideContent {
  switch (guide) {
    case 'installed':
      return {
        eyebrow: '홈 화면 바로가기',
        title: '이미 홈 화면에 추가되어 있어요',
        description:
          '지금 홈 화면에 추가한 바로가기(앱처럼 열리는 화면)로 보고 계십니다. 다음부터는 홈 화면의 유은이 아이콘을 눌러 바로 만나실 수 있어요.',
        steps: [],
      };

    case 'inapp': {
      const appLabel = appName || '이 앱';
      return {
        eyebrow: `${appLabel} 안에서 열림`,
        title: `${appLabel} 안에서는 바로 추가할 수 없어요`,
        description:
          '지금은 앱 안의 브라우저로 보고 계셔서 홈 화면에 추가하는 메뉴가 숨어 있어요. 브라우저(Safari·Chrome)로 한 번만 옮겨 열면 바로 추가할 수 있습니다.',
        steps: [
          {
            visual: (
              <IconChip>
                <MoreVertical className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                오른쪽 위 <strong className="font-semibold">⋮</strong> 또는 공유 버튼을 누릅니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <Share className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                <strong className="font-semibold">다른 브라우저로 열기</strong>에서{' '}
                <strong className="font-semibold">Safari</strong> 또는{' '}
                <strong className="font-semibold">Chrome</strong>을 선택합니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <Smartphone className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                열린 브라우저에서{' '}
                <strong className="font-semibold">홈화면에 바로가기 추가</strong> 버튼을 다시 눌러
                주세요.
              </>
            ),
          },
        ],
        note: '또는 아래 주소를 복사해 Safari·Chrome 주소창에 붙여 넣어 열어도 됩니다.',
      };
    }

    case 'ios':
      return {
        eyebrow: 'iPhone · iPad',
        title: '홈 화면에 바로가기 추가 방법',
        description: 'Safari에서 아래 순서대로 누르면 홈 화면에 유은이 아이콘이 생깁니다.',
        steps: [
          {
            visual: (
              <IconChip>
                <Share className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                하단 가운데의 <strong className="font-semibold">공유 버튼(□↑)</strong>을 누릅니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <Smartphone className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                메뉴를 아래로 내려 <strong className="font-semibold">홈 화면에 추가</strong>를
                선택합니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <Check className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                오른쪽 위 <strong className="font-semibold">추가</strong>를 누르면 홈 화면에
                아이콘이 생깁니다.
              </>
            ),
          },
        ],
        note: 'Safari가 아닌 다른 브라우저에서는 공유 메뉴 위치가 조금 다를 수 있어요.',
      };

    case 'android':
      return {
        eyebrow: 'Android',
        title: '홈 화면에 바로가기 추가 방법',
        description: 'Chrome에서 아래 순서대로 누르면 홈 화면에 유은이 아이콘이 생깁니다.',
        steps: [
          {
            visual: (
              <IconChip>
                <MoreVertical className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                Chrome 오른쪽 위 <strong className="font-semibold">⋮</strong> 메뉴를 누릅니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <Download className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                <strong className="font-semibold">홈 화면에 추가</strong> 또는{' '}
                <strong className="font-semibold">앱 설치</strong>를 선택합니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <Check className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                <strong className="font-semibold">추가</strong>를 누르면 홈 화면에 아이콘이
                생깁니다.
              </>
            ),
          },
        ],
        note: '삼성 인터넷 브라우저는 오른쪽 아래 ☰ 메뉴 → “홈 화면에 추가”를 눌러 주세요.',
      };

    default:
      return {
        eyebrow: 'PC 브라우저',
        title: '홈 화면(바탕화면)에 바로가기 추가 방법',
        description: '브라우저에서 아래 중 편한 방법을 선택하면 바로가기나 앱처럼 설치됩니다.',
        steps: [
          {
            visual: (
              <IconChip>
                <Download className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                주소창 오른쪽의 <strong className="font-semibold">설치 아이콘</strong>을 누릅니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <MoreVertical className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                또는 브라우저 오른쪽 위 <strong className="font-semibold">⋮</strong> 메뉴에서{' '}
                <strong className="font-semibold">앱 설치</strong> ·{' '}
                <strong className="font-semibold">바로가기 만들기</strong>를 선택합니다.
              </>
            ),
          },
          {
            visual: (
              <IconChip>
                <Check className="h-4 w-4" />
              </IconChip>
            ),
            text: (
              <>
                <strong className="font-semibold">설치</strong>를 누르면 바탕화면과 앱 목록에
                아이콘이 생깁니다.
              </>
            ),
          },
        ],
        note: '휴대폰에서는 열려 있는 브라우저에 맞는 홈 화면 추가 안내가 자동으로 나옵니다.',
      };
  }
}

export function AddToHomeModal({ guide, appName, onClose }: AddToHomeModalProps) {
  const [copied, setCopied] = useState(false);
  const content = buildGuideContent(guide, appName);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    setCopied(false);
  }, [guide]);

  const handleCopy = async () => {
    let succeeded = false;

    // Modern browsers: Clipboard API (works on HTTPS with a user gesture).
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(SITE_URL);
        succeeded = true;
      } catch {
        succeeded = false;
      }
    }

    // Fallback — especially for in-app browsers (KakaoTalk, Instagram) that
    // block the Clipboard API: a temporary textarea + execCommand('copy').
    if (!succeeded) {
      try {
        const field = document.createElement('textarea');
        field.value = SITE_URL;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.top = '-1000px';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.focus();
        field.select();
        field.setSelectionRange(0, SITE_URL.length);
        succeeded = document.execCommand('copy');
        document.body.removeChild(field);
      } catch {
        succeeded = false;
      }
    }

    if (succeeded) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className="animate-modal-fade fixed inset-0 z-50 flex items-end justify-center bg-[var(--color-pine-deep)]/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-to-home-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-scale max-h-[88vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-[var(--color-sand)] bg-[var(--color-ivory)] p-6 text-[var(--color-ink)] sm:rounded-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-[0.12em] text-[var(--color-gold)]">
              {content.eyebrow}
            </p>
            <h3
              id="add-to-home-title"
              className="mt-1.5 font-display text-xl font-bold leading-snug text-[var(--color-ink)] break-keep"
              style={{ textWrap: 'balance' }}
            >
              {content.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--color-ink-muted)] hover:bg-[var(--color-sand)]/50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {guide === 'installed' ? (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[var(--color-sand)] bg-[var(--color-cream)] p-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-pine)] text-[var(--color-cream)]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-[var(--color-ink-muted)] break-keep">
              {content.description}
            </p>
          </div>
        ) : (
          <>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] break-keep">
              {content.description}
            </p>

            <ol className="mt-5 space-y-3.5">
              {content.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex items-center gap-2">
                    <StepBadge step={index + 1} />
                    {step.visual}
                  </span>
                  <span className="pt-1 text-sm leading-relaxed text-[var(--color-ink)] break-keep">
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>

            {content.note && (
              <p className="mt-5 rounded-xl border border-[var(--color-sand)] bg-[var(--color-cream)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--color-ink-muted)] break-keep">
                {content.note}
              </p>
            )}

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--color-sand)] bg-[var(--color-cream)] px-3.5 py-2.5">
              <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-[var(--color-ink)]">
                {SITE_URL}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-sand)] bg-[var(--color-ivory)] px-3 text-xs font-semibold text-[var(--color-pine)] transition-colors hover:border-[var(--color-pine)]/40"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--color-berry)]" aria-hidden="true" />
                    <span role="status">복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>주소 복사</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}

        <div className="mt-6 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] cursor-pointer rounded-xl bg-[var(--color-pine)] px-6 text-sm font-semibold text-[var(--color-cream)] hover:bg-[var(--color-pine-soft)]"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
