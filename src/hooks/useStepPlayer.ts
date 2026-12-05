import { useCallback, useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

export interface StepPlayer {
  step: number;
  total: number;
  playing: boolean;
  atEnd: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  reset: () => void;
  goTo: (index: number) => void;
}

/**
 * Step-by-step player for teaching animations. Never autoplays; stops at the end;
 * pauses while the tab is hidden so a forgotten simulation costs nothing.
 */
export function useStepPlayer(total: number, intervalMs = 2200): StepPlayer {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  const clear = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  useEffect(() => {
    clear();
    if (!playing) return undefined;
    if (step >= total - 1) {
      setPlaying(false);
      return undefined;
    }
    timer.current = window.setTimeout(() => setStep((s) => Math.min(s + 1, total - 1)), intervalMs);
    return clear;
  }, [playing, step, total, intervalMs]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const goTo = useCallback((index: number) => setStep(Math.max(0, Math.min(total - 1, index))), [total]);

  return {
    step,
    total,
    playing,
    atEnd: step >= total - 1,
    play: () => {
      if (step >= total - 1) setStep(0);
      setPlaying(true);
    },
    pause: () => setPlaying(false),
    toggle: () => {
      if (playing) setPlaying(false);
      else {
        if (step >= total - 1) setStep(0);
        setPlaying(true);
      }
    },
    next: () => {
      setPlaying(false);
      setStep((s) => Math.min(s + 1, total - 1));
    },
    prev: () => {
      setPlaying(false);
      setStep((s) => Math.max(s - 1, 0));
    },
    reset: () => {
      setPlaying(false);
      setStep(0);
    },
    goTo: (index: number) => {
      setPlaying(false);
      goTo(index);
    },
  };
}
