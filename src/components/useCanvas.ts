import { useEffect, useRef, useState } from 'react';
export function useCanvas(draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(ref.current!.parentElement!);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const cv = ref.current!, d = window.devicePixelRatio || 1;
    cv.width = size.w * d; cv.height = size.h * d;
    cv.style.width = size.w + 'px'; cv.style.height = size.h + 'px';
    const c = cv.getContext('2d')!;
    c.scale(d, d); draw(c, size.w, size.h);
  });
  return { ref, size };
}
