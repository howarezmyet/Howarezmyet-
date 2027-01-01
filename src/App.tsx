/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export default function App() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [dismissedInstall, setDismissedInstall] = useState(false);

  // Initial deep-link hash preserved from shared URLs (e.g. #brand.html?b=joya)
  const [initialHash] = useState(() => {
    const h = window.location.hash.slice(1);
    return h ? `#${h}` : '#index.html';
  });

  useEffect(() => {
    // Register service worker for PWA & offline caching (production + preview)
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
    }

    // Keep top URL hash & title synced when navigating inside howarezmyet.html
    const onMsg = (e: MessageEvent) => {
      if (e.data && typeof e.data.hzHash === 'string') {
        const nextHash = `#${e.data.hzHash}`;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash);
        }
      }
      if (e.data && typeof e.data.hzTitle === 'string') {
        document.title = e.data.hzTitle;
      }
    };
    window.addEventListener('message', onMsg);

    // PWA install detection
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);
    setIsIOS(/iphone|ipad|ipod/i.test(window.navigator.userAgent));

    const onBIP = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', onBIP);
    window.addEventListener('appinstalled', onInstalled);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      window.removeEventListener('message', onMsg);
      window.removeEventListener('beforeinstallprompt', onBIP);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  const canShowInstall = !isInstalled && !dismissedInstall && (!!deferredPrompt || isIOS);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#fff8fc]">
      <iframe
        src={`${import.meta.env.BASE_URL}howarezmyet.html${initialHash}`}
        title="HOWAREZMYET — أعمالي"
        className="block h-full w-full border-0"
      />

      {!isOnline && (
        <div className="fixed bottom-4 left-4 z-50 rounded-full bg-[#8b0cbf] px-4 py-1.5 text-xs font-medium text-[#f4fd89] shadow-lg">
          وضع بدون إنترنت — يتم عرض النسخة المحفوظة
        </div>
      )}

      {canShowInstall && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full border-2 border-[#f4fd89] bg-[#8b0cbf] px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
          <button
            type="button"
            onClick={deferredPrompt ? handleInstall : () => setShowIOSGuide(true)}
            className="cursor-pointer whitespace-nowrap px-1"
          >
            تثبيت التطبيق ♥
          </button>
          <button
            type="button"
            onClick={() => setDismissedInstall(true)}
            aria-label="إغلاق"
            className="cursor-pointer rounded-full px-1 text-[#f4fd89] hover:opacity-80"
          >
            ×
          </button>
        </div>
      )}

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl border-2 border-[#e7cdf5] bg-white p-5 text-center text-[#4a1368] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-base font-bold text-[#8b0cbf]">تثبيت HOWAREZMYET على الآيفون</h2>
            <p className="mt-2 text-sm leading-relaxed">
              اضغط على زر <strong>المشاركة (Share)</strong> في Safari، ثم اختر{' '}
              <strong>إضافة إلى الشاشة الرئيسية</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full cursor-pointer rounded-full bg-[#8b0cbf] py-2 text-sm font-semibold text-white"
            >
              حسناً
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
