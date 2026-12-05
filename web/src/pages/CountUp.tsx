import { useEffect, useState } from 'react';

export function CountUp({ value }: { value: number | null }) {
  const reduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (value === null || reduced) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduced]);

  const shown = value === null ? null : reduced ? value : n;
  return <>{shown === null ? '—' : shown.toLocaleString('en-US')}</>;
}
