'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hexToRgbTriplet } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioUIContextValue {
  ambientHex: string;
  setAmbientHex: (hex: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  cmdOpen: boolean;
  setCmdOpen: (open: boolean) => void;
  reducedMotion: boolean;
  scrollTo: (top: number, options?: { duration?: number; immediate?: boolean }) => void;
  cancelScrollTo: () => void;
  setScrollLocked: (locked: boolean) => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue>({
  ambientHex: '#FF5A26',
  setAmbientHex: () => {},
  menuOpen: false,
  setMenuOpen: () => {},
  cmdOpen: false,
  setCmdOpen: () => {},
  reducedMotion: false,
  scrollTo: () => {},
  cancelScrollTo: () => {},
  setScrollLocked: () => {},
});

export function usePortfolioUI() {
  return useContext(PortfolioUIContext);
}

export function PortfolioProviders({ children }: { children: React.ReactNode }) {
  const [ambientHex, setAmbientHexState] = useState('#FF5A26');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const setAmbientHex = useCallback((hex: string) => {
    setAmbientHexState(hex);
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--ambient-rgb', hexToRgbTriplet(hex));
    }
  }, []);

  const scrollTo = useCallback(
    (top: number, options?: { duration?: number; immediate?: boolean }) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(top, {
          duration: options?.duration ?? 1.05,
          immediate: options?.immediate ?? false,
        });
        return;
      }
      if (typeof window !== 'undefined') {
        window.scrollTo({ top, behavior: options?.immediate ? 'auto' : 'smooth' });
      }
    },
    [],
  );

  const cancelScrollTo = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.reset();
      return;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(window.scrollX, window.scrollY);
    }
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (locked) lenis?.stop();
    else lenis?.start();
    if (typeof document !== 'undefined') {
      document.body.style.overflow = locked ? 'hidden' : '';
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lenis synced with GSAP ScrollTrigger (auto-disabled for reduced motion)
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  return (
    <PortfolioUIContext.Provider
      value={{
        ambientHex,
        setAmbientHex,
        menuOpen,
        setMenuOpen,
        cmdOpen,
        setCmdOpen,
        reducedMotion,
        scrollTo,
        cancelScrollTo,
        setScrollLocked,
      }}
    >
      {children}
    </PortfolioUIContext.Provider>
  );
}
