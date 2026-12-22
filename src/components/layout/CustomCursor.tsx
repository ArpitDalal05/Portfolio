'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { usePortfolioUI } from './PortfolioProviders';

/**
 * Optical Reticle Cursor (desktop pointer: fine only)
 * Replaces the generic dot with a precision architectural lens ring + crosshair ticks
 * that morphs cleanly into a frosted glass pill label over [data-cursor] targets.
 */
export function CustomCursor() {
  const { reducedMotion } = usePortfolioUI();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 620, damping: 42, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 620, damping: 42, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine || reducedMotion) {
      setEnabled(false);
      setVisible(false);
      return;
    }
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      const el = e.target as HTMLElement | null;
      const cursorHost = el?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(cursorHost?.dataset.cursor ?? null);
      setInteractive(Boolean(el?.closest('a, button, input, textarea, [role="button"]')));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      setEnabled(false);
      setVisible(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [rawX, rawY, reducedMotion]);

  if (!enabled || !visible) return null;

  const isPill = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      style={{ x, y }}
      animate={{
        width: isPill ? 78 : interactive ? 40 : 28,
        height: isPill ? 30 : interactive ? 40 : 28,
        scale: pressed ? 0.88 : 1,
        borderRadius: 9999,
      }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
    >
      {isPill ? (
        <span className="flex h-full w-full items-center justify-center gap-1.5 rounded-full border border-white/40 bg-[#0B0D10]/55 px-3 backdrop-blur-md shadow-[0_6px_22px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.28)]">
          <span className="h-1 w-1 rounded-full bg-white" />
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white">
            {label}
          </span>
        </span>
      ) : (
        <span className="relative flex h-full w-full items-center justify-center rounded-full border border-white/45 mix-blend-difference transition-colors">
          {/* Precision 4-point optical reticle ticks */}
          <span className="absolute -top-[3px] left-1/2 h-[5px] w-[1px] -translate-x-1/2 bg-white/80" />
          <span className="absolute -bottom-[3px] left-1/2 h-[5px] w-[1px] -translate-x-1/2 bg-white/80" />
          <span className="absolute top-1/2 -left-[3px] h-[1px] w-[5px] -translate-y-1/2 bg-white/80" />
          <span className="absolute top-1/2 -right-[3px] h-[1px] w-[5px] -translate-y-1/2 bg-white/80" />
          <span className="h-[3px] w-[3px] rounded-full bg-white" />
        </span>
      )}
    </motion.div>
  );
}
