import { business } from '../config/business';

export function openNow(now = new Date()) {
  const h = business.hours[now.getDay()];
  const m = now.getHours() * 60 + now.getMinutes();
  return !!h && m >= h.open * 60 && m < h.close * 60;
}

export function statusText(now = new Date()) {
  const h = business.hours[now.getDay()];
  const hh = (x: number) => `${x % 12 || 12} ${x < 12 ? 'a. m.' : 'p. m.'}`;
  if (openNow(now)) return `Abierto · hasta ${hh(h!.close)}`;
  const m = now.getHours() * 60 + now.getMinutes();
  if (h && m < h.open * 60) return `Cerrado · abre ${hh(h.open)}`;
  for (let i = 1; i <= 7; i++) {
    const n = business.hours[(now.getDay() + i) % 7];
    if (n) return `Cerrado · abre ${i === 1 ? 'mañana ' : ''}${hh(n.open)}`;
  }
  return 'Cerrado';
}
