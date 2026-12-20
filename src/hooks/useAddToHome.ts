import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

export type AddToHomeGuide = 'installed' | 'inapp' | 'ios' | 'android' | 'desktop';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export interface AddToHomeState {
  /** Manual guide to show when the native install prompt is not available. */
  guide: AddToHomeGuide;
  /** Name of the in-app browser (e.g. 카카오톡, 인스타그램) when detected. */
  appName: string | null;
  canNativePrompt: boolean;
  isStandalone: boolean;
  justInstalled: boolean;
}

// ---------------------------------------------------------------------------
// Global capture: beforeinstallprompt can fire early, so the listeners are
// attached at module load (before React renders) and shared by every button.
// ---------------------------------------------------------------------------
let deferredPrompt: BeforeInstallPromptEvent | null = null;
let justInstalledFlag = false;
let snapshotVersion = 0;
const subscribers = new Set<() => void>();

function emitChange() {
  snapshotVersion += 1;
  subscribers.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  subscribers.add(listener);
  return () => {
    subscribers.delete(listener);
  };
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    // Keep Chrome/Edge's install event so our button can trigger the native dialog.
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    emitChange();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    justInstalledFlag = true;
    emitChange();
  });
}

const STANDALONE_MEDIA_QUERIES = [
  '(display-mode: standalone)',
  '(display-mode: fullscreen)',
  '(display-mode: minimal-ui)',
  '(display-mode: window-controls-overlay)',
];

function isStandaloneNow(): boolean {
  if (typeof window === 'undefined') return false;
  const mediaMatch = STANDALONE_MEDIA_QUERIES.some((query) => {
    try {
      return window.matchMedia(query).matches;
    } catch {
      return false;
    }
  });
  const iosStandalone =
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return mediaMatch || iosStandalone;
}

function detectInAppBrowser(userAgent: string): string | null {
  if (/KAKAOTALK/i.test(userAgent)) return '카카오톡';
  if (/Instagram/i.test(userAgent)) return '인스타그램';
  if (/FBAN|FBAV|FB_IAB|FB4A|FB_IOS/i.test(userAgent)) return '페이스북';
  if (/Line\//i.test(userAgent)) return '라인';
  if (/DaumApps/i.test(userAgent)) return '다음 앱';
  if (/NAVER/i.test(userAgent)) return '네이버 앱';
  if (/TikTok|BytedanceWebview|musical_ly/i.test(userAgent)) return '틱톡';
  if (/Snapchat/i.test(userAgent)) return '스냅챗';
  if (/MicroMessenger/i.test(userAgent)) return '위챗';
  if (/WhatsApp/i.test(userAgent)) return '왓츠앱';
  if (/Twitter/i.test(userAgent)) return 'X(트위터)';
  // Generic Android WebView (e.g. inside other apps): "... Android ... ; wv)".
  if (/Android/i.test(userAgent) && /;\s*wv\)/i.test(userAgent)) {
    return '앱 내 브라우저';
  }
  return null;
}

function isIOSDevice(userAgent: string): boolean {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return true;
  // iPadOS 13+ reports itself as a Mac; touch points give it away.
  return (
    typeof navigator !== 'undefined' &&
    /Macintosh/i.test(userAgent) &&
    navigator.maxTouchPoints > 1
  );
}

function isAndroidDevice(userAgent: string): boolean {
  return /Android/i.test(userAgent);
}

let cachedVersion = -1;
let cachedSnapshot: AddToHomeState | null = null;

function computeSnapshot(): AddToHomeState {
  const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const standalone = isStandaloneNow();
  const appName = detectInAppBrowser(userAgent);

  let guide: AddToHomeGuide;
  if (standalone || justInstalledFlag) {
    guide = 'installed';
  } else if (appName) {
    guide = 'inapp';
  } else if (isIOSDevice(userAgent)) {
    guide = 'ios';
  } else if (isAndroidDevice(userAgent)) {
    guide = 'android';
  } else {
    guide = 'desktop';
  }

  return {
    guide,
    appName,
    canNativePrompt: Boolean(deferredPrompt),
    isStandalone: standalone,
    justInstalled: justInstalledFlag,
  };
}

function getSnapshot(): AddToHomeState {
  if (cachedSnapshot && cachedVersion === snapshotVersion) {
    return cachedSnapshot;
  }
  cachedSnapshot = computeSnapshot();
  cachedVersion = snapshotVersion;
  return cachedSnapshot;
}

function getServerSnapshot(): AddToHomeState {
  return {
    guide: 'desktop',
    appName: null,
    canNativePrompt: false,
    isStandalone: false,
    justInstalled: false,
  };
}

export function useAddToHome() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [modalGuide, setModalGuide] = useState<AddToHomeGuide | null>(null);
  const [modalAppName, setModalAppName] = useState<string | null>(null);

  // Re-evaluate when the display mode changes (e.g. opened from the home screen).
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const lists = STANDALONE_MEDIA_QUERIES.map((query) => {
      try {
        return window.matchMedia(query);
      } catch {
        return null;
      }
    }).filter((list): list is MediaQueryList => Boolean(list));

    const onChange = () => emitChange();
    lists.forEach((list) => {
      if (typeof list.addEventListener === 'function') {
        list.addEventListener('change', onChange);
      }
    });
    return () => {
      lists.forEach((list) => {
        if (typeof list.removeEventListener === 'function') {
          list.removeEventListener('change', onChange);
        }
      });
    };
  }, []);

  const openGuide = useCallback((guide: AddToHomeGuide, appName: string | null) => {
    setModalAppName(appName);
    setModalGuide(guide);
  }, []);

  const handleAddToHome = useCallback(async () => {
    const current = getSnapshot();

    if (current.isStandalone || current.justInstalled) {
      openGuide('installed', null);
      return;
    }

    if (deferredPrompt) {
      const promptEvent = deferredPrompt;
      // A saved beforeinstallprompt event can only be prompted once.
      deferredPrompt = null;
      emitChange();
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === 'accepted') {
          justInstalledFlag = true;
          emitChange();
          return;
        }
        // The visitor dismissed the native install sheet; respect that and stop.
        return;
      } catch {
        // Prompt could not be shown — fall back to the manual guide below.
      }
    }

    openGuide(current.guide === 'installed' ? 'installed' : current.guide, current.appName);
  }, [openGuide]);

  const closeModal = useCallback(() => {
    setModalGuide(null);
  }, []);

  return {
    ...state,
    modalGuide,
    modalAppName,
    handleAddToHome,
    closeModal,
  };
}
