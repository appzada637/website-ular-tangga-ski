import { Compass, Globe, Users, Zap } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { InteractiveCard } from './InteractiveCard';

export function FeaturesBento() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="sorotan"
      ref={ref}
      className={`mx-auto max-w-6xl px-4 py-16 transition-[transform,opacity] duration-500 ease-out sm:px-6 sm:py-24 lg:px-8 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-medium text-emerald-700 transition-colors duration-500 dark:text-emerald-400">
          Sorotan Utama
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-500 sm:text-3xl dark:text-zinc-100">
          Dirancang Ringkas untuk Kenyamanan Bermain
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600 transition-colors duration-500 dark:text-zinc-400">
          Empat prinsip sederhana yang menjaga pengalaman bermain tetap cepat, mudah dipahami, dan terasa akrab di setiap perangkat.
        </p>
      </div>

      {/* Asymmetric Bento Grid with cursor spotlight glow */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1: Wide feature card */}
        <InteractiveCard className="p-6 sm:p-8 md:col-span-2">
          <div className="flex h-full flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-emerald-700 transition-[transform,colors,border-color] duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-emerald-400 dark:group-hover:border-emerald-600">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-500 dark:text-zinc-100">
                Langsung Main di Browser
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 sm:text-base dark:text-zinc-400">
                Tidak perlu mengunduh aplikasi, membuat akun, atau mengisi formulir panjang. Cukup buka tautan game dan papan permainan siap digunakan dalam hitungan detik.
              </p>
            </div>

            {/* Minimalist geometric board path motif */}
            <div
              aria-hidden="true"
              className="hidden shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-[transform,colors,border-color] duration-300 group-hover:scale-[1.03] group-hover:border-emerald-300/70 lg:block dark:border-zinc-800 dark:bg-zinc-950 dark:group-hover:border-emerald-700/60"
            >
              <svg
                width="136"
                height="104"
                viewBox="0 0 136 104"
                fill="none"
                className="text-slate-300 transition-colors duration-500 dark:text-zinc-700"
              >
                <rect x="4" y="4" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="38" y="4" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="72" y="4" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="106" y="4" width="26" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="4" y="38" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="38" y="38" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="72" y="38" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="106" y="38" width="26" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="4" y="72" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="38" y="72" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="72" y="72" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <rect x="106" y="72" width="26" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M18 86L52 18"
                  stroke="#047857"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="18" cy="86" r="5" fill="#047857" />
                <circle cx="52" cy="18" r="5" fill="#047857" />
                <path
                  d="M119 18C105 32 126 54 86 86"
                  stroke="#64748B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="3 3"
                />
              </svg>
            </div>
          </div>
        </InteractiveCard>

        {/* Card 2: Compact card */}
        <InteractiveCard className="p-6 sm:p-8">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-emerald-700 transition-[transform,colors,border-color] duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-emerald-400 dark:group-hover:border-emerald-600">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-500 dark:text-zinc-100">
                Permainan Giliran Interaktif
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 dark:text-zinc-400">
                Alur permainan bergiliran yang jelas memungkinkan teman atau keluarga bermain bersama dari satu layar secara bergantian.
              </p>
            </div>
          </div>
        </InteractiveCard>

        {/* Card 3: Compact card */}
        <InteractiveCard className="p-6 sm:p-8">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-emerald-700 transition-[transform,colors,border-color] duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-emerald-400 dark:group-hover:border-emerald-600">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-500 dark:text-zinc-100">
                Ringan & Responsif
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 dark:text-zinc-400">
                Aset yang ringkas membuat waktu muat terasa cepat dan tata letak papan menyesuaikan ukuran layar ponsel hingga monitor lebar.
              </p>
            </div>
          </div>
        </InteractiveCard>

        {/* Card 4: Wide editorial card */}
        <InteractiveCard className="p-6 sm:p-8 md:col-span-2">
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-emerald-700 transition-[transform,colors,border-color] duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-emerald-400 dark:group-hover:border-emerald-600">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-500 dark:text-zinc-100">
                Sentuhan Modern
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 sm:text-base dark:text-zinc-400">
                Mempertahankan aturan tradisional ular tangga—maju sesuai angka dadu, memanjat tangga, dan turun saat bertemu ular—dalam tampilan antarmuka yang rapi, bersih, dan nyaman dipandang.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-100 pt-4 text-xs text-slate-500 transition-colors duration-500 dark:border-zinc-800 dark:text-zinc-400">
              <span>Aturan Klasik 100 Petak</span>
              <span aria-hidden="true">·</span>
              <span>Lempar Dadu Interaktif</span>
              <span aria-hidden="true">·</span>
              <span>Tanpa Iklan Mengganggu</span>
            </div>
          </div>
        </InteractiveCard>
      </div>
    </section>
  );
}
