export function scrollPageTo(top, { duration, onFinish } = {}) {
  const start = window.scrollY;
  const destination = Math.max(0, Math.min(top, document.documentElement.scrollHeight - window.innerHeight));
  const distance = destination - start;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (motion.matches || Math.abs(distance) < 1) {
    window.scrollTo({ top: destination, behavior: 'instant' });
    return null;
  }

  const length = duration ?? Math.min(1400, 850 + Math.abs(distance) * 0.35);
  const began = performance.now();
  const input = new AbortController();
  let frame;

  function stop() {
    if (input.signal.aborted) return;
    input.abort();
    cancelAnimationFrame(frame);
    onFinish?.();
  }

  function step(now) {
    if (motion.matches || document.querySelector('dialog[open]')) {
      stop();
      return;
    }

    const progress = Math.max(0, Math.min(1, (now - began) / length));
    const eased = progress * progress * (3 - 2 * progress);
    window.scrollTo({ top: start + distance * eased, behavior: 'instant' });
    if (progress === 1) stop();
    else frame = requestAnimationFrame(step);
  }

  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    window.addEventListener(event, stop, { passive: true, signal: input.signal });
  }
  frame = requestAnimationFrame(step);
  return stop;
}
