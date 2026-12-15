/** All page animations: reveal on scroll, counters, parallax, sticky header and mobile menu. Runs on every page load (also after View Transitions). */
let cleanup: (() => void) | null = null;

export function initMotion() {
  cleanup?.();
  const listeners: (() => void)[] = [];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // Reveal on scroll
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-words], .draw:not(.draw--now), .steps, [data-count]');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => (el.textContent = el.dataset.count ?? ''));
  } else {
    // Elements hidden with clip-path have no visible area, so we watch their parent instead.
    const map = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (map.get(e.target) ?? []).forEach((el) => {
            el.classList.add('is-in');
            if (el.dataset.count) countUp(el);
          });
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    targets.forEach((el) => {
      const watch = el.dataset.reveal === 'clip' && el.parentElement ? el.parentElement : el;
      if (!map.has(watch)) map.set(watch, []);
      map.get(watch)!.push(el);
      io.observe(watch);
    });
    listeners.push(() => io.disconnect());
  }

  // Parallax
  const para = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  let ticking = false;
  const header = document.querySelector<HTMLElement>('.header');
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header?.classList.toggle('is-scrolled', window.scrollY > 12);
      if (!reduce) {
        const vh = window.innerHeight;
        para.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const speed = parseFloat(el.dataset.parallax || '0.08');
          const offset = (r.top + r.height / 2 - vh / 2) * -speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
      }
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  listeners.push(() => window.removeEventListener('scroll', onScroll));
  onScroll();

  // Mobile menu
  const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
  const toggle = (open?: boolean) => {
    if (!header || !btn) return;
    const isOpen = open ?? !header.classList.contains('is-open');
    header.classList.toggle('is-open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.setAttribute('aria-label', isOpen ? btn.dataset.close! : btn.dataset.open!);
    btn.querySelector('.i-open')?.toggleAttribute('hidden', isOpen);
    btn.querySelector('.i-close')?.toggleAttribute('hidden', !isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };
  const onBtn = () => toggle();
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && header?.classList.contains('is-open') && toggle(false);
  btn?.addEventListener('click', onBtn);
  document.addEventListener('keydown', onKey);
  listeners.push(() => {
    btn?.removeEventListener('click', onBtn);
    document.removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
  });

  cleanup = () => listeners.forEach((f) => f());
}

function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count || 0);
  const dur = 1400;
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(end * eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
