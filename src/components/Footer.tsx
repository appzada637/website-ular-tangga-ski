import { ArrowUp, ExternalLink } from 'lucide-react';
import { GAME_URL } from './Header';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white transition-colors duration-500 ease-in-out dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md">
            <p className="text-base font-bold tracking-tight text-slate-900 transition-colors duration-500 dark:text-zinc-100">
              Ular Tangga
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 dark:text-zinc-400">
              Etalase digital dan catatan pembuatan proyek web interaktif Ular Tangga. Dibuat sebagai ruang dokumentasi sederhana sekaligus tempat bermain langsung dari peramban.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-emerald-700 underline-offset-4 transition-colors duration-300 hover:underline dark:text-emerald-400"
            >
              <span>game-ular-tangga-ski-p.vercel.app</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <span aria-hidden="true" className="text-slate-300 dark:text-zinc-700">
              ·
            </span>

            <a
              href="#top"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-slate-600 transition-colors duration-300 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <span>Ke Atas</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 transition-colors duration-500 dark:border-zinc-800 dark:text-zinc-500">
          <p className="tabular-nums">© 2026 Proyek Web Ular Tangga</p>
          <p>Halaman Etalase & Biografi Proyek</p>
        </div>
      </div>
    </footer>
  );
}
