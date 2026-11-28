import type { Layer } from '../scene/glass';
import { products } from './menu';

export type Family = 'Con espresso' | 'Filtrados' | 'Fríos' | 'Sin café';

export interface Drink {
  id: string;
  family: Family;
  ml: number;
  iced?: boolean;
  size?: number;
  caffeine: number;
  kcal: number;
  how: string;
  layers: (Layer & { label: string })[];
}

const ESP = '#2b1208', CREMA = '#a0612e', MILK = '#eadbc4', FOAM = '#f7f0e4';

const raw: Drink[] = [
  { id: 'espresso', family: 'Con espresso', ml: 60, size: 0.8, caffeine: 128, kcal: 5, how: '18 g de café · 36 g de bebida · 28 segundos',
    layers: [{ key: 'espresso', label: 'Espresso', color: ESP, amount: 0.26 }, { key: 'foam', label: 'Crema', color: CREMA, amount: 0.05 }] },
  { id: 'cortado', family: 'Con espresso', ml: 120, size: 0.85, caffeine: 128, kcal: 45, how: 'Doble espresso cortado con la misma cantidad de leche',
    layers: [{ key: 'espresso', label: 'Espresso', color: ESP, amount: 0.25 }, { key: 'milk', label: 'Leche', color: MILK, amount: 0.22 }, { key: 'foam', label: 'Espuma fina', color: FOAM, amount: 0.04 }] },
  { id: 'flat-white', family: 'Con espresso', ml: 180, size: 0.9, caffeine: 128, kcal: 90, how: 'Doble ristretto y leche sedosa con microespuma',
    layers: [{ key: 'espresso', label: 'Ristretto', color: ESP, amount: 0.22 }, { key: 'milk', label: 'Leche', color: MILK, amount: 0.46 }, { key: 'foam', label: 'Microespuma', color: FOAM, amount: 0.05 }] },
  { id: 'capuchino', family: 'Con espresso', ml: 240, caffeine: 128, kcal: 110, how: 'Un tercio espresso, un tercio leche, un tercio espuma',
    layers: [{ key: 'espresso', label: 'Espresso', color: ESP, amount: 0.24 }, { key: 'milk', label: 'Leche', color: MILK, amount: 0.3 }, { key: 'foam', label: 'Espuma', color: FOAM, amount: 0.3 }] },
  { id: 'latte', family: 'Con espresso', ml: 300, size: 1.05, caffeine: 128, kcal: 150, how: 'Doble espresso, mucha leche y una capa fina de espuma',
    layers: [{ key: 'espresso', label: 'Espresso', color: ESP, amount: 0.18 }, { key: 'milk', label: 'Leche', color: MILK, amount: 0.6 }, { key: 'foam', label: 'Espuma', color: FOAM, amount: 0.1 }] },
  { id: 'mocaccino', family: 'Con espresso', ml: 300, size: 1.05, caffeine: 128, kcal: 230, how: 'Cacao de Piura al fondo, espresso, leche y espuma',
    layers: [{ key: 'choco', label: 'Cacao', color: '#3d1c0e', amount: 0.13 }, { key: 'espresso', label: 'Espresso', color: ESP, amount: 0.16 }, { key: 'milk', label: 'Leche', color: MILK, amount: 0.46 }, { key: 'foam', label: 'Espuma', color: '#f2e2cc', amount: 0.11 }] },
  { id: 'americano', family: 'Con espresso', ml: 300, size: 1.05, caffeine: 128, kcal: 10, how: 'Doble espresso sobre agua caliente',
    layers: [{ key: 'espresso', label: 'Espresso + agua', color: '#3a1a0b', amount: 0.82 }, { key: 'foam', label: 'Crema', color: '#7a4422', amount: 0.03 }] },
  { id: 'v60', family: 'Filtrados', ml: 350, size: 1.08, caffeine: 160, kcal: 5, how: '20 g de café de origen · 320 g de agua a 93 °C · 3 minutos',
    layers: [{ key: 'espresso', label: 'Filtrado de origen', color: '#5a2a10', amount: 0.86 }] },
  { id: 'pasado', family: 'Filtrados', ml: 300, size: 1.02, caffeine: 140, kcal: 5, how: 'Filtrado lento en tela, como en casa',
    layers: [{ key: 'espresso', label: 'Café pasado', color: '#401c0b', amount: 0.84 }] },
  { id: 'cold-brew', family: 'Fríos', ml: 350, iced: true, size: 1.08, caffeine: 200, kcal: 5, how: 'Molienda gruesa reposada 18 horas en agua fría',
    layers: [{ key: 'espresso', label: 'Cold brew', color: '#2e1407', amount: 0.8 }] },
  { id: 'iced-latte', family: 'Fríos', ml: 400, iced: true, size: 1.12, caffeine: 128, kcal: 150, how: 'Leche fría con hielo y el espresso vertido encima',
    layers: [{ key: 'milk', label: 'Leche fría', color: MILK, amount: 0.5 }, { key: 'espresso', label: 'Espresso', color: '#4a2410', amount: 0.3 }] },
  { id: 'frappe', family: 'Fríos', ml: 450, iced: true, size: 1.14, caffeine: 128, kcal: 320, how: 'Espresso, cacao, leche y hielo licuados, con crema batida',
    layers: [{ key: 'choco', label: 'Moca licuado', color: '#8a5634', amount: 0.62 }, { key: 'foam', label: 'Crema batida', color: '#fbf4ea', amount: 0.24 }] },
  { id: 'chocolate', family: 'Sin café', ml: 300, size: 1.05, caffeine: 20, kcal: 260, how: 'Cacao 70 % de Piura batido con leche entera',
    layers: [{ key: 'choco', label: 'Chocolate', color: '#5b2c14', amount: 0.76 }, { key: 'foam', label: 'Espuma', color: '#c99a73', amount: 0.08 }] },
  { id: 'jugo-naranja', family: 'Sin café', ml: 400, size: 1.1, caffeine: 0, kcal: 170, how: 'Naranjas exprimidas al momento, sin azúcar',
    layers: [{ key: 'espresso', label: 'Jugo de naranja', color: '#f08a1c', amount: 0.84 }, { key: 'foam', label: 'Pulpa', color: '#f7b24a', amount: 0.04 }] },
];

const steps: Record<string, string[]> = {
  espresso: ['Molemos 18 g al momento', 'Prensamos parejo con 15 kg', 'Extraemos 36 g en 28 segundos', 'Se sirve con su crema intacta'],
  cortado: ['Extraemos un doble espresso', 'Calentamos la leche sin mucha espuma', 'Cortamos el espresso con la misma cantidad de leche'],
  'flat-white': ['Extraemos un doble ristretto (más corto y dulce)', 'Texturizamos la leche hasta que quede sedosa', 'Vertemos fino para dejar solo microespuma'],
  capuchino: ['Extraemos un doble espresso', 'Espumamos la leche hasta duplicar su volumen', 'Vertemos: un tercio leche, un tercio espuma'],
  latte: ['Extraemos un doble espresso', 'Texturizamos la leche a 60 °C', 'Vertemos despacio y dibujamos el latte art'],
  mocaccino: ['Disolvemos cacao de Piura en el fondo', 'Extraemos el espresso encima del cacao', 'Completamos con leche y espuma'],
  americano: ['Servimos agua caliente a 90 °C', 'Extraemos el doble espresso encima', 'Así conserva la crema arriba'],
  v60: ['Molemos 20 g del café de origen de la semana', 'Pre-infusión de 30 s para que el café "florezca"', 'Vertemos en círculos hasta 320 g', 'Listo en 3 minutos'],
  pasado: ['Molemos medio-grueso', 'Pasamos el café lento por filtro de tela', 'Servimos recién hecho'],
  'cold-brew': ['Molemos grueso', 'Reposamos en agua fría 18 horas', 'Filtramos y servimos sobre hielo'],
  'iced-latte': ['Llenamos el vaso de hielo', 'Agregamos leche fría', 'Vertemos el espresso encima: por eso quedan las capas'],
  frappe: ['Licuamos espresso, cacao, leche y hielo', 'Servimos bien frío', 'Coronamos con crema batida'],
  chocolate: ['Derretimos cacao 70 % de Piura', 'Lo batimos con leche entera caliente', 'Terminamos con espuma de cacao'],
  'jugo-naranja': ['Elegimos naranjas de jugo del día', 'Exprimimos al momento', 'Servimos sin azúcar ni agua'],
};

const ranking = ['flat-white', 'latte', 'cold-brew', 'capuchino', 'v60'];

export const drinks = raw.map((d) => {
  const p = products.find((x) => x.id === d.id)!;
  const rank = ranking.indexOf(d.id);
  return { ...d, name: p.name, price: p.price, desc: p.desc, img: p.img, steps: steps[d.id] ?? [d.how], rank: rank >= 0 ? rank + 1 : null };
});
export type FullDrink = (typeof drinks)[number];
export const families: Family[] = ['Con espresso', 'Filtrados', 'Fríos', 'Sin café'];
export const topDrinks = ranking.map((id) => drinks.find((d) => d.id === id)!);
