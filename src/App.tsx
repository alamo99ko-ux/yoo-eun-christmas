import { useEffect, useState } from 'react';
import { Snowflake, Trees } from 'lucide-react';
import { AddToHomeButton } from './components/AddToHomeButton';
import { AddToHomeModal } from './components/AddToHomeModal';
import { FamilyPartySection } from './components/FamilyPartySection';
import { GuestbookSection } from './components/GuestbookSection';
import { GrowthSection } from './components/GrowthSection';
import { LightboxModal } from './components/LightboxModal';
import { MomentCard } from './components/MomentCard';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { SocialLinksSection } from './components/SocialLinksSection';
import { HERO_IMAGE_URL, MOMENTS, STORAGE_KEYS } from './config/siteConfig';
import { useAddToHome } from './hooks/useAddToHome';
import { MomentItem } from './types/keepsake';

export default function App() {
  const addToHome = useAddToHome();
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);
  const [selectedMomentId, setSelectedMomentId] = useState<string | null>(null);
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.customPhotos);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return {};
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.customPhotos, JSON.stringify(customPhotos));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [customPhotos]);

  const selectedIndex = selectedMomentId
    ? MOMENTS.findIndex((item) => item.id === selectedMomentId)
    : -1;
  const selectedMoment: MomentItem | null = selectedIndex >= 0 ? MOMENTS[selectedIndex] : null;

  const handleReplacePhoto = (momentId: string, dataUrl: string) => {
    setCustomPhotos((prev) => ({
      ...prev,
      [momentId]: dataUrl,
    }));
  };

  const handleResetPhoto = (momentId: string) => {
    setCustomPhotos((prev) => {
      const next = { ...prev };
      delete next[momentId];
      return next;
    });
  };

  const handlePrevMoment = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + MOMENTS.length) % MOMENTS.length;
    setSelectedMomentId(MOMENTS[prevIdx].id);
  };

  const handleNextMoment = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % MOMENTS.length;
    setSelectedMomentId(MOMENTS[nextIdx].id);
  };

  return (
    <div className="min-h-screen bg-[var(--color-cream)] text-[var(--color-ink)]">
      {/* Top Bar Contract: Single 56px row, 3 clean zones */}
      <header className="sticky top-0 z-30 border-b border-[var(--color-sand)]/80 bg-[var(--color-cream)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-[var(--color-pine)] whitespace-nowrap shrink-0 sm:text-lg"
          >
            고유은의 크리스마스
          </a>

          <nav
            aria-label="주요 메뉴"
            className="hidden items-center gap-5 text-sm font-medium text-[var(--color-ink-muted)] md:flex lg:gap-7"
          >
            <a
              href="#top"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--color-berry)]"
            >
              기념 인사
            </a>
            <a
              href="#moments"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--color-berry)]"
            >
              다섯 순간
            </a>
            <a
              href="#growth"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--color-berry)]"
            >
              이유식 순간
            </a>
            <a
              href="#guestbook"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--color-berry)]"
            >
              축복 방명록
            </a>
            <a
              href="#channels"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--color-berry)]"
            >
              채널 보기
            </a>
          </nav>

          <a
            href="#guestbook"
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-lg bg-[var(--color-berry)] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-berry-dark)] whitespace-nowrap sm:text-sm"
          >
            축하 남기기
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Banner with gentle falling snow */}
        <section
          aria-labelledby="hero-title"
          className="relative isolate flex min-h-[540px] w-full items-center overflow-hidden bg-[var(--color-pine-deep)] sm:min-h-[600px] lg:min-h-[660px]"
        >
          {!heroImgError && (
            <img
              src={HERO_IMAGE_URL}
              alt="따뜻한 조명과 장식으로 꾸며진 크리스마스 트리 거실 풍경"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />
          )}

          {/* Measured scrim for crisp WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-pine-deep)]/70 via-[var(--color-pine-deep)]/60 to-[var(--color-pine-deep)]/82"
          />

          <SnowfallCanvas active={snowEnabled} />

          <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-24">
            <p className="text-xs font-medium tracking-[0.16em] text-[var(--color-gold-soft)] sm:text-sm">
              2026년 12월 25일 · 첫 번째 성탄절 기념
            </p>

            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2rem,5vw,3.65rem)] font-bold leading-[1.2] tracking-tight text-[var(--color-cream)]"
              style={{ textWrap: 'balance' }}
            >
              고유은의 첫 번째 크리스마스{' '}
              <span className="inline-flex align-middle text-[var(--color-gold-soft)]" aria-hidden="true">
                <Trees className="h-[0.88em] w-[0.88em] stroke-[1.75]" />
              </span>
            </h1>

            <div
              className="mt-6 h-px w-16 bg-[var(--color-gold-soft)]/70"
              aria-hidden="true"
            />

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--color-cream)]/92 sm:text-lg">
              올겨울 온 세상이 반짝이는 날에 찾아온 작은 기적.
              사랑스러운 아기 고유은의 포근한 첫 성탄절 다섯 순간을 함께 축복해 주세요.
            </p>

            <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#moments"
                className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-[var(--color-berry)] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-berry-dark)] whitespace-nowrap sm:text-[15px]"
              >
                다섯 순간 둘러보기
              </a>
              <a
                href="#guestbook"
                className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-[var(--color-cream)]/40 bg-[var(--color-pine-deep)]/40 px-8 py-3 text-sm font-medium text-[var(--color-cream)] backdrop-blur-sm transition-colors hover:border-[var(--color-gold-soft)] hover:bg-[var(--color-pine-deep)]/65 whitespace-nowrap sm:text-[15px]"
              >
                축복 메시지 남기기
              </a>
              <AddToHomeButton variant="hero" onClick={addToHome.handleAddToHome} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSnowEnabled((prev) => !prev)}
            aria-pressed={snowEnabled}
            className="absolute right-4 bottom-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--color-cream)]/25 bg-[var(--color-pine-deep)]/55 px-3 py-1.5 text-xs font-medium text-[var(--color-cream)]/90 backdrop-blur-sm transition-colors hover:border-[var(--color-gold-soft)]/60 cursor-pointer sm:right-6 sm:bottom-6"
          >
            <Snowflake className="h-3.5 w-3.5 text-[var(--color-gold-soft)]" aria-hidden="true" />
            <span>{snowEnabled ? '눈 내림 끄기' : '눈 내림 켜기'}</span>
          </button>
        </section>

        {/* Five Precious Moments Editorial Gallery */}
        <section
          id="moments"
          aria-labelledby="moments-heading"
          className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.14em] text-[var(--color-gold)]">
              다섯 가지 기록
            </p>
            <h2
              id="moments-heading"
              className="mt-2 font-display text-2xl font-bold leading-snug text-[var(--color-ink)] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              유은이의 소중한 순간들
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              카드를 누르면 이야기와 함께 크게 볼 수 있고, 가족이 간직한 실제 사진으로 바꿀 수도 있습니다.
            </p>
          </div>

          {/* Compact gallery: 2 cols on mobile, 3 on tablet, all 5 in one row on desktop */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4">
            {MOMENTS.map((moment) => (
              <div
                key={moment.id}
                className="w-[calc(50%_-_0.375rem)] sm:w-[calc(33.333%_-_0.667rem)] lg:w-[calc(20%_-_0.8rem)]"
              >
                <MomentCard
                  moment={moment}
                  imageUrl={customPhotos[moment.id] || moment.defaultImage}
                  onOpen={(item) => setSelectedMomentId(item.id)}
                />
              </div>
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 sm:px-8" aria-hidden="true">
          <div className="h-px w-full bg-[var(--color-sand)]" />
        </div>

        {/* First food & growth moments */}
        <GrowthSection />

        <div className="mx-auto max-w-6xl px-5 sm:px-8" aria-hidden="true">
          <div className="h-px w-full bg-[var(--color-sand)]" />
        </div>

        {/* 2026 Christmas family party & tummy time */}
        <FamilyPartySection />

        <div className="mx-auto max-w-6xl px-5 sm:px-8" aria-hidden="true">
          <div className="h-px w-full bg-[var(--color-sand)]" />
        </div>

        {/* Blessing Letter Card + Guestbook */}
        <GuestbookSection />

        {/* YouTube Shorts & Instagram Links */}
        <SocialLinksSection />

        {/* Add to home screen CTA (second placement, above the footer) */}
        <section
          id="install"
          aria-labelledby="install-heading"
          className="border-t border-[var(--color-sand)] bg-[var(--color-cream)]"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-10 text-center sm:px-8 sm:py-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[var(--color-gold)]">
                다음에도 한 번에
              </p>
              <h2
                id="install-heading"
                className="mt-2 font-display text-xl font-bold leading-snug text-[var(--color-ink)] break-keep sm:text-2xl"
                style={{ textWrap: 'balance' }}
              >
                유은이 크리스마스를 홈화면에 저장해 두세요
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)] break-keep">
                홈 화면에 바로가기를 추가하면 다음부터는 앱처럼 한 번 눌러 바로 열 수 있습니다.
              </p>
            </div>
            <AddToHomeButton variant="band" onClick={addToHome.handleAddToHome} />
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--color-cream)]/10 bg-[var(--color-pine-deep)] text-[var(--color-cream)]/75">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-center text-xs sm:flex-row sm:px-8 sm:text-left">
          <p className="font-display text-sm text-[var(--color-cream)]">
            고유은의 첫 번째 크리스마스
          </p>
          <p>2026년 12월 · 사랑과 축복으로 기록한 가족 기념 페이지</p>
        </div>
      </footer>

      {addToHome.modalGuide && (
        <AddToHomeModal
          guide={addToHome.modalGuide}
          appName={addToHome.modalAppName}
          onClose={addToHome.closeModal}
        />
      )}

      <LightboxModal
        moment={selectedMoment}
        imageUrl={
          selectedMoment ? customPhotos[selectedMoment.id] || selectedMoment.defaultImage : ''
        }
        hasCustomPhoto={Boolean(selectedMoment && customPhotos[selectedMoment.id])}
        totalCount={MOMENTS.length}
        currentIndex={selectedIndex}
        onClose={() => setSelectedMomentId(null)}
        onPrev={handlePrevMoment}
        onNext={handleNextMoment}
        onReplacePhoto={handleReplacePhoto}
        onResetPhoto={handleResetPhoto}
      />
    </div>
  );
}
