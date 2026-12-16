import { ExternalLink, Globe, Maximize2, Minimize2, RefreshCw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { GAME_URL } from './Header';

export function GameShowcase() {
  const { ref, visible } = useReveal<HTMLElement>();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [iframeKey, setIframeKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [iframeKey]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsNativeFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setIsLoaded(false);
    setIframeKey((prev) => prev + 1);
    window.setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const handleToggleFullscreen = async () => {
    const target = containerRef.current;
    if (!target) {
      setIsExpanded((prev) => !prev);
      return;
    }

    if (document.fullscreenElement === target) {
      try {
        await document.exitFullscreen();
      } catch {
        setIsExpanded(false);
      }
      return;
    }

    if (!isExpanded && typeof target.requestFullscreen === 'function') {
      try {
        await target.requestFullscreen();
        return;
      } catch {
        // Fallback smoothly to expanded viewport height inside the page
      }
    }

    setIsExpanded((prev) => !prev);
  };

  const expandedState = isExpanded || isNativeFullscreen;

  return (
    <section
      id="mainkan"
      ref={ref}
      className={`mx-auto max-w-6xl px-4 py-12 transition-[transform,opacity] duration-500 ease-out sm:px-6 sm:py-16 lg:px-8 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-emerald-700 transition-colors duration-500 dark:text-emerald-400">
            Etalase Interaktif
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-500 sm:text-3xl dark:text-zinc-100">
            Mainkan Langsung di Halaman Ini
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-600 transition-colors duration-500 dark:text-zinc-400">
          Pratinjau langsung aplikasi web Ular Tangga. Muat ulang papan kapan saja atau buka di tab terpisah untuk ruang layar penuh.
        </p>
      </div>

      {/* Browser-style application frame with subtle active glow */}
      <div
        ref={containerRef}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[colors,border-color,box-shadow] duration-500 ease-in-out hover:border-emerald-400/70 hover:shadow-[0_16px_44px_-14px_rgba(16,185,129,0.22)] focus-within:border-emerald-500/80 focus-within:shadow-[0_16px_44px_-14px_rgba(16,185,129,0.28)] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/50 dark:focus-within:border-emerald-400/70"
      >
        {/* Top control bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3 transition-colors duration-500 ease-in-out dark:border-zinc-800 dark:bg-zinc-900/90">
          <div className="flex min-w-0 items-center gap-2.5 text-xs text-slate-600 transition-colors duration-500 dark:text-zinc-400">
            <Globe className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span className="truncate font-mono text-slate-800 transition-colors duration-500 dark:text-zinc-200">
              game-ular-tangga-ski-p.vercel.app
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden shrink-0 whitespace-nowrap sm:inline">
              {isRefreshing || !isLoaded ? 'Menyiapkan papan' : 'Siap dimainkan'}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-[colors,transform,border-color] duration-300 hover:border-emerald-400/70 hover:bg-slate-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:border-emerald-500/60 dark:hover:bg-zinc-700"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh Game</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-[colors,transform,border-color] duration-300 hover:border-emerald-400/70 hover:bg-slate-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:border-emerald-500/60 dark:hover:bg-zinc-700"
            >
              {expandedState ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ukuran Normal</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Layar Penuh</span>
                </>
              )}
            </button>

            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-[colors,transform] duration-300 hover:bg-slate-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              <span>Buka Link Asli</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Responsive iframe viewport */}
        <div
          className={`relative w-full bg-slate-100 transition-colors duration-500 dark:bg-zinc-950 ${
            isNativeFullscreen
              ? 'h-[calc(100vh-54px)]'
              : expandedState
                ? 'h-[82vh] min-h-[640px]'
                : 'h-[580px] sm:h-[680px] lg:h-[760px]'
          }`}
        >
          {!isLoaded && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50/85 px-4 text-center backdrop-blur-sm transition-colors duration-500 dark:bg-zinc-950/85">
              <p className="text-sm font-medium text-slate-800 dark:text-zinc-200">
                Memuat papan permainan Ular Tangga...
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                Menghubungkan ke game-ular-tangga-ski-p.vercel.app
              </p>
            </div>
          )}

          <iframe
            key={iframeKey}
            src={GAME_URL}
            title="Game Web Interaktif Ular Tangga"
            loading="eager"
            allow="fullscreen"
            onLoad={() => setIsLoaded(true)}
            className="h-full w-full border-0"
          />
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500 transition-colors duration-500 dark:text-zinc-400">
        Tips: Jika perangkat seluler Anda terasa sempit untuk bermain di dalam bingkai, pilih{' '}
        <a
          href={GAME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          Buka Link Asli
        </a>{' '}
        untuk tampilan penuh di tab baru.
      </p>
    </section>
  );
}
