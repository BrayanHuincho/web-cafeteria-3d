import { $, $$ } from '../../lib/dom';
import { openNow, statusText } from '../../lib/schedule';

const btn = $('#menuBtn')!, menu = $('#mnav')!;
const set = (v: boolean) => { menu.classList.toggle('open', v); btn.setAttribute('aria-expanded', String(v)); document.body.style.overflow = v ? 'hidden' : ''; };
btn.addEventListener('click', () => set(!menu.classList.contains('open')));
$$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));

$$('[data-status]').forEach((el) => {
  const o = openNow();
  el.toggleAttribute('data-open', o);
  el.textContent = statusText();
});

const nav = $('#nav')!;
const solid = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', solid, { passive: true }); solid();
