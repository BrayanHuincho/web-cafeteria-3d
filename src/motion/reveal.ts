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
  const fit = () => el.style.setProperty('--dur', `${track.scrollWidth / 2 / Math.max(24, innerWidth * 0.045)}s`);
  fit();
  new ResizeObserver(fit).observe(track);
  new IntersectionObserver(([e]) => el.classList.toggle('is-off', !e.isIntersecting)).observe(el);
});
