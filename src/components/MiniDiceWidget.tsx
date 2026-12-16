import { ArrowUpRight, Dices } from 'lucide-react';
import { useState } from 'react';

const BOARD_TILES = [21, 22, 23, 24, 25, 26];

export function MiniDiceWidget() {
  const [diceValue, setDiceValue] = useState(4);
  const [tileIndex, setTileIndex] = useState(3);
  const [isRolling, setIsRolling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const rollDice = () => {
    setIsRolling(true);
    const nextRoll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(nextRoll);
    setTileIndex((prev) => (prev + nextRoll) % BOARD_TILES.length);
    window.setTimeout(() => {
      setIsRolling(false);
    }, 360);
  };

  return (
    <div
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 p-2.5 transition-[border-color,box-shadow,background-color] duration-500 ease-in-out hover:border-emerald-400/70 hover:shadow-[0_10px_28px_-10px_rgba(16,185,129,0.28)] dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-emerald-500/50 dark:hover:shadow-[0_10px_28px_-10px_rgba(52,211,153,0.22)]"
    >
      <button
        type="button"
        onClick={rollDice}
        aria-label="Lempar dadu mini interaktif"
        className="group/dice inline-flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-[transform,background-color,border-color,box-shadow] duration-200 hover:border-emerald-400 hover:bg-emerald-100 hover:shadow-[0_0_18px_rgba(16,185,129,0.3)] active:scale-95 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:border-emerald-500/60 dark:hover:bg-emerald-900/50"
      >
        <Dices
          className={`h-4 w-4 transition-transform duration-300 ${
            isRolling
              ? 'rotate-180 scale-115'
              : isHovered
                ? 'rotate-12 scale-105'
                : 'group-hover/dice:rotate-12'
          }`}
          aria-hidden="true"
        />
        <span className="tabular-nums">Dadu: {diceValue}</span>
      </button>

      <div className="flex items-center gap-1" aria-label="Pratinjau ubin papan bernomor">
        {BOARD_TILES.map((tile, idx) => {
          const isActive = idx === tileIndex;
          const isLadder = tile === 24;
          return (
            <button
              key={tile}
              type="button"
              onClick={() => setTileIndex(idx)}
              className={`relative flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-medium tabular-nums transition-[transform,background-color,border-color,color,box-shadow] duration-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                isActive
                  ? ' -translate-y-0.5 border-emerald-500 bg-emerald-600 text-white shadow-[0_0_16px_rgba(16,185,129,0.45)] dark:border-emerald-400 dark:bg-emerald-500 dark:text-zinc-950'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-emerald-700 dark:hover:text-emerald-300'
              }`}
            >
              {tile}
              {isLadder && !isActive && (
                <ArrowUpRight
                  className="absolute -top-1 -right-1 h-2.5 w-2.5 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <span className="px-1.5 text-[11px] text-slate-500 transition-colors duration-500 dark:text-zinc-400">
        Sentuh dadu atau petak
      </span>
    </div>
  );
}
