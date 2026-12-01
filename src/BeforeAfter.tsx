import { useCallback, useRef, useState } from "react";
import { PHOTOS } from "./data";

/**
 * Interactive before/after drag.
 * NOTE: one stock photo + CSS "grime" filter stands in for real job shots.
 * OWNER: replace with true before/after photos of your own jobs (checklist item).
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(56);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  return (
    <div
      ref={wrapRef}
      className="ba-handle group relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-2xl shadow-lift select-none sm:aspect-[16/8]"
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      role="slider"
      aria-label="Drag to compare carpet before and after cleaning"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
        if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
      }}
    >
      {/* AFTER (clean) — base layer */}
      <img
        src={PHOTOS.beforeAfter.src}
        alt={PHOTOS.beforeAfter.alt}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />

      {/* BEFORE (grimy) — clipped layer */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img
          src={PHOTOS.beforeAfter.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "sepia(0.45) saturate(0.55) brightness(0.72) contrast(0.92)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 70%, rgba(74,58,34,0.35), transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(60,52,36,0.3), transparent 55%)",
          }}
        />
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 rounded-full bg-ink-950/80 px-3.5 py-1.5 text-xs font-bold tracking-widest text-white uppercase backdrop-blur-sm">
        Before
      </span>
      <span className="absolute top-4 right-4 rounded-full bg-steam-600/90 px-3.5 py-1.5 text-xs font-bold tracking-widest text-white uppercase backdrop-blur-sm">
        After
      </span>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]" />
        <div className="absolute top-1/2 -left-[22px] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-love-600 text-white shadow-lift transition-transform duration-200 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6-4 6 4 6M15 6l4 6-4 6" />
          </svg>
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink-950/70 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
        ⟵ drag the handle ⟶
      </span>
    </div>
  );
}
