import { ReactNode, useRef, useState } from 'react';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
}

export function InteractiveCard({ children, className = '' }: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const updatePosition = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={(e) => updatePosition(e.clientX, e.clientY)}
      onPointerDown={(e) => updatePosition(e.clientX, e.clientY)}
      onPointerEnter={(e) => updatePosition(e.clientX, e.clientY)}
      onPointerLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.01] hover:border-emerald-400/70 hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.22)] active:scale-[0.99] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/50 dark:hover:shadow-[0_14px_36px_-12px_rgba(52,211,153,0.18)] ${className}`}
    >
      {/* Pointer-following radial spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pointer.x}% ${pointer.y}%, rgba(16, 185, 129, 0.13), transparent 62%)`,
        }}
      />
      <div className="relative z-10 h-full transition-colors duration-500 ease-in-out">
        {children}
      </div>
    </div>
  );
}
