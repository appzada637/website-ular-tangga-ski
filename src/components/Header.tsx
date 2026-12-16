import { Clock, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export const GAME_URL = 'https://game-ular-tangga-ski-p.vercel.app/';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'Cerita', href: '#cerita' },
  { label: 'Sorotan', href: '#sorotan' },
  { label: 'Mainkan', href: '#mainkan' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePlayers, setActivePlayers] = useState(24);
  const [isRotating, setIsRotating] = useState(false);

  // Periodic realistic estimation of active web players
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActivePlayers((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + delta;
        return Math.min(34, Math.max(17, next));
      });
    }, 4500);
    return () => window.clearInterval(interval);
  }, []);

  const handleThemeClick = () => {
    setIsRotating(true);
    onToggleTheme();
    window.setTimeout(() => setIsRotating(false), 400);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-md transition-colors duration-500 ease-in-out dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Project Title + Live Stats Badges */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-slate-900 transition-colors duration-500 ease-in-out hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:text-zinc-100 dark:hover:text-emerald-400"
          >
            Ular Tangga
          </a>

          {/* Live Stats Badges */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              title="Estimasi simulasi jumlah pemain aktif di web"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200/90 bg-emerald-50/90 px-2.5 py-1 text-[11px] font-medium text-emerald-800 transition-colors duration-500 ease-in-out dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="tabular-nums">
                ~{activePlayers} <span className="hidden sm:inline">Pemain Aktif</span>
                <span className="sm:hidden">Aktif</span>
              </span>
            </div>

            <div
              title="Rata-rata durasi per sesi permainan: 12 Menit (estimasi)"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors duration-500 ease-in-out sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <Clock className="h-3 w-3 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span className="tabular-nums">~12m / sesi</span>
            </div>
          </div>
        </div>

        {/* Right: Concise Navigation + Rotating Theme Toggle */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-6">
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 underline-offset-4 transition-colors duration-300 hover:text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Rotating Sun / Moon Theme Toggle */}
          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
            title={theme === 'light' ? 'Beralih ke Mode Gelap' : 'Beralih ke Mode Terang'}
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-[colors,transform,border-color,box-shadow] duration-500 ease-in-out hover:border-emerald-400/70 hover:text-emerald-700 hover:shadow-[0_0_16px_rgba(16,185,129,0.2)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
          >
            <span
              className={`inline-flex transition-transform duration-500 ease-out ${
                isRotating ? 'rotate-180 scale-110' : 'rotate-0'
              }`}
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              )}
            </span>
            <span className="hidden whitespace-nowrap sm:inline">
              {theme === 'light' ? 'Gelap' : 'Terang'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors duration-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-slate-200 bg-slate-50 px-4 py-3 transition-colors duration-500 ease-in-out md:hidden dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span className="tabular-nums">~12m / sesi</span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
