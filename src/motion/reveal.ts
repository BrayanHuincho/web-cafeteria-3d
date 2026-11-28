import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $$, reducedMotion } from '../lib/dom';

gsap.registerPlugin(ScrollTrigger);

if (!reducedMotion()) {
  const lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis;

  $$('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: 'expo.out', delay: Number(el.dataset.reveal || 0),
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
} else {
  $$('[data-reveal]').forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
}

export { gsap, ScrollTrigger };

document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((el) => {
  const track = el.firstElementChild as HTMLElement;
  let x = 0;
  let last = 0;
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(el);
  const step = (now: number) => {
    const dt = last ? Math.min(now - last, 50) / 1000 : 0;
    last = now;
    if (visible && !document.hidden) {
      const half = track.scrollWidth / 2;
      const speed = Math.min(48, Math.max(14, el.clientWidth * 0.032));
      x = (x + speed * dt) % half;
      track.style.transform = `translate3d(${-x}px, 0, 0)`;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});
