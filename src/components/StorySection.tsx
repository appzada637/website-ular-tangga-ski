import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { InteractiveCard } from './InteractiveCard';

const STORY_CHAPTERS = [
  {
    index: '01',
    title: 'Ide Awal',
    subtitle: 'Menjembatani Permainan Klasik & Praktis',
    body: 'Ular Tangga adalah permainan papan yang hampir semua orang kenal sejak kecil—sederhana, spontan, dan mudah dimainkan lintas usia. Proyek ini lahir dari keinginan untuk menghadirkan kembali pengalaman tersebut ke ruang digital tanpa hambatan: tidak perlu menyiapkan papan fisik, tidak perlu mengunduh berkas, dan bisa langsung dibuka lewat satu tautan.',
  },
  {
    index: '02',
    title: 'Desain Papan & Mekanik',
    subtitle: 'Kejelasan Petak & Ritme Giliran',
    body: 'Fokus utama perancangan berada pada keterbacaan papan 100 petak serta kejelasan alur giliran antar pemain. Setiap lemparan dadu, perpindahan pion, momen naik tangga menuju puncak, hingga kejutan turun ular dirancang agar terasa responsif, intuitif, dan tetap menjaga ketegangan khas permainan papan tradisional.',
  },
  {
    index: '03',
    title: 'Pengembangan Web & Deployment di Vercel',
    subtitle: 'Ringan, Lintas Perangkat & Cloud-Hosted',
    body: 'Dibangun dengan arsitektur web modern yang ringan agar berjalan lancar baik di layar laptop maupun ponsel genggam. Aplikasi di-deploy secara cloud melalui Vercel sehingga pembaruan dapat disajikan cepat dan siap diakses kapan saja oleh pemain di berbagai jaringan.',
  },
];

export function StorySection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="cerita"
      ref={ref}
      className={`mx-auto max-w-6xl px-4 py-16 transition-[transform,opacity] duration-500 ease-out sm:px-6 sm:py-24 lg:px-8 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left editorial column with narrative intro and studio photo */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-emerald-700 transition-colors duration-500 dark:text-emerald-400">
            Biografi Proyek
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-500 sm:text-3xl dark:text-zinc-100">
            Cerita di Balik Pembuatan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 transition-colors duration-500 dark:text-zinc-400">
            Lebih dari sekadar menyalin aturan ke layar, pembuatan game ini adalah latihan merangkum interaksi fisik menjadi antarmuka web yang ringkas, tenang, dan menyenangkan untuk dimainkan bersama.
          </p>

          <div className="group mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[border-color,box-shadow,background-color] duration-500 ease-in-out hover:border-emerald-400/70 hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.2)] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/50">
            {!imgError ? (
              <img
                src="/src/assets/images/story_concept_sketch_1797437827636.jpg"
                alt="Sketsa alur papan permainan di atas kertas berpetak dengan pensil mekanik dan dua pion kayu"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center bg-slate-100 p-6 text-center dark:bg-zinc-900">
                <span className="font-serif text-sm text-slate-500 dark:text-zinc-400">
                  Sketsa Konsep & Alur Papan
                </span>
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-slate-500 transition-colors duration-500 dark:text-zinc-400">
            Ilustrasi konseptual pemetaan petak, jalur tangga, dan ritme giliran pemain.
          </p>
        </div>

        {/* Right interactive story cards */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {STORY_CHAPTERS.map((chapter) => (
            <InteractiveCard key={chapter.index} className="p-6 sm:p-7">
              <article className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                <div className="shrink-0">
                  <span className="inline-block font-serif text-2xl font-semibold text-emerald-700 tabular-nums transition-transform duration-300 group-hover:scale-110 dark:text-emerald-400">
                    {chapter.index}.
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-500 dark:text-zinc-100">
                      {chapter.title}
                    </h3>
                    <span aria-hidden="true" className="text-slate-300 dark:text-zinc-700">
                      ·
                    </span>
                    <span className="text-sm text-slate-500 transition-colors duration-500 dark:text-zinc-400">
                      {chapter.subtitle}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 transition-colors duration-500 sm:text-base dark:text-zinc-400">
                    {chapter.body}
                  </p>
                </div>
              </article>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
