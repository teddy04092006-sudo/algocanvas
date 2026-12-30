let ctx: AudioContext | null = null, last = 0, muted = false;
export const setMuted = (m: boolean) => { muted = m; };
/** value in 0..1 maps to 180–1080 Hz. */
export function tone(value: number) {
  if (muted) return;
  ctx ??= new AudioContext();
  void ctx.resume();
  const t = ctx.currentTime;
  if (t - last < 0.025) return;
  last = t;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'triangle'; o.frequency.value = 180 + value * 900;
  g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.08);
}
