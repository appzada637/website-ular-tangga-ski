import { ArrowDown, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { GAME_URL } from './Header';
import { MiniDiceWidget } from './MiniDiceWidget';

const PROJECT_FACTS = [
  { metric: '100 Petak', detail: 'Papan permainan bernomor utuh' },
  { metric: '100% Web', detail: 'Langsung jalan tanpa instalasi' },
  { metric: 'Lintas Layar', detail: 'Nyaman di ponsel dan laptop' },
  { metric: 'Vercel Cloud', detail: 'Akses cepat dari mana saja' },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8 lg:pt-16 lg:pb-24"
    >
      {/* Editorial metadata strip */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 transition-colors duration-500 ease-in-out dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 transition-colors duration-500 ease-in-out dark:text-zinc-400">
          <span>Biografi Proyek</span>
          <span aria-hidden="true">·</span>
          <span>Eksplorasi Web Interaktif</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">2026</span>
        </div>

        <a
          href={GAME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-emerald-700 transition-colors duration-300 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          <span className="font-mono">game-ular-tangga-ski-p.vercel.app</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Hero 2-column split */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h1 className="max-w-2xl text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] font-bold tracking-tight text-slate-900 transition-colors duration-500 ease-in-out dark:text-zinc-100">
              Menghidupkan Kembali Nostalgia Ular Tangga ke Layar Web Modern
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 transition-colors duration-500 ease-in-out sm:text-lg dark:text-zinc-400">
              Sebuah proyek eksplorasi web interaktif yang menerjemahkan kehangatan permainan papan klasik ke dalam ruang digital yang tenang dan ringan. Dibangun agar siapa saja dapat langsung melempar dadu dan bermain bersama langsung dari peramban tanpa perlu mengunduh aplikasi tambahan.
            </p>

            {/* Interactive Mini Dice & Board Tile Widget */}
            <div>
              <MiniDiceWidget />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#mainkan"
              className="btn-shimmer inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(4,120,87,0.55)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-[0_12px_28px_-8px_rgba(16,185,129,0.65)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <span>Mainkan Sekarang</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-[transform,colors,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-slate-50 hover:shadow-[0_10px_24px_-10px_rgba(16,185,129,0.28)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-500/60 dark:hover:bg-zinc-800"
            >
              <span>Buka Tab Baru</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="group h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[border-color,box-shadow,background-color] duration-500 ease-in-out hover:border-emerald-400/70 hover:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.22)] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/50">
            {!imgError ? (
              <img
                src="/src/assets/images/hero_board_showcase_1797437826910.jpg"
                alt="Papan permainan Ular Tangga kayu minimalis dengan pion hijau dan dadu gading di atas meja studio"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-slate-100 p-8 text-center transition-colors duration-500 dark:bg-zinc-900">
                <p className="font-serif text-lg font-medium text-slate-800 dark:text-zinc-200">
                  Papan Ular Tangga Klasik
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                  Edisi Web Interaktif
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-width project specification strip below hero split */}
      <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 transition-colors duration-500 ease-in-out lg:grid-cols-4 dark:border-zinc-800">
        {PROJECT_FACTS.map((item) => (
          <div key={item.metric}>
            <dt className="text-base font-semibold tracking-tight text-slate-900 tabular-nums transition-colors duration-500 ease-in-out dark:text-zinc-100">
              {item.metric}
            </dt>
            <dd className="mt-1 text-sm text-slate-600 transition-colors duration-500 ease-in-out dark:text-zinc-400">
              {item.detail}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
