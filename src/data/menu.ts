import type { Category, Product } from '../lib/types';

export const categories: Category[] = ['Espresso', 'Filtrados', 'Fríos', 'Sin café', 'Pastelería', 'Café en grano'];

const img = (n: string) => `/img/${n}.webp`;

export const products: Product[] = [
  { id: 'espresso', name: 'Espresso', desc: 'Doble shot de nuestro blend de la casa. Corto, dulce y con cuerpo.', price: 7, cat: 'Espresso', img: img('espresso'), unit: '60 ml', notes: ['Cacao', 'Panela'] },
  { id: 'cortado', name: 'Cortado', desc: 'Espresso con un toque de leche texturizada.', price: 9, cat: 'Espresso', img: img('cortado'), unit: '120 ml' },
  { id: 'flat-white', name: 'Flat white', desc: 'Doble ristretto y leche sedosa. El favorito de la barra.', price: 12, cat: 'Espresso', img: img('flat-white'), unit: '180 ml', tag: 'Favorito' },
  { id: 'capuchino', name: 'Capuchino', desc: 'Espresso, leche y una buena capa de espuma.', price: 11, cat: 'Espresso', img: img('capuchino'), unit: '240 ml' },
  { id: 'latte', name: 'Latte', desc: 'Suave y cremoso, con latte art en cada taza.', price: 12, cat: 'Espresso', img: img('latte'), unit: '300 ml' },
  { id: 'mocaccino', name: 'Mocaccino', desc: 'Espresso, cacao de Piura y leche. Postre en taza.', price: 13, cat: 'Espresso', img: img('mocaccino'), unit: '300 ml' },
  { id: 'americano', name: 'Americano', desc: 'Doble espresso alargado con agua caliente.', price: 8, cat: 'Espresso', img: img('americano'), unit: '300 ml' },
  { id: 'v60', name: 'V60 de origen', desc: 'Filtrado a mano con el café de origen de la semana.', price: 14, cat: 'Filtrados', img: img('metodo-v60'), unit: '350 ml', tag: 'Origen', notes: ['Floral', 'Cítrico'] },
  { id: 'pasado', name: 'Café pasado', desc: 'Como en casa: filtrado lento, limpio y aromático.', price: 9, cat: 'Filtrados', img: img('pasado'), unit: '300 ml' },
  { id: 'filtrado', name: 'Filtrado del día', desc: 'Taza grande y rellenable hasta las 11 a. m.', price: 8, cat: 'Filtrados', img: img('filtrado'), unit: '350 ml' },
  { id: 'cold-brew', name: 'Cold brew', desc: 'Reposado 18 horas en frío. Dulce y sin amargor.', price: 13, cat: 'Fríos', img: img('cold-brew'), unit: '350 ml', tag: 'Nuevo' },
  { id: 'iced-latte', name: 'Iced latte', desc: 'Espresso doble sobre hielo y leche fría.', price: 13, cat: 'Fríos', img: img('iced-latte'), unit: '400 ml' },
  { id: 'frappe', name: 'Frappé moca', desc: 'Licuado con hielo, cacao y crema batida.', price: 15, cat: 'Fríos', img: img('frappe'), unit: '450 ml' },
  { id: 'jugo-naranja', name: 'Jugo de naranja', desc: 'Exprimido al momento, sin azúcar añadida.', price: 10, cat: 'Sin café', img: img('jugo-naranja'), unit: '400 ml' },
  { id: 'chocolate', name: 'Chocolate caliente', desc: 'Cacao 70 % de Piura con leche entera.', price: 12, cat: 'Sin café', img: img('latte-art'), unit: '300 ml' },
  { id: 'croissant', name: 'Croissant de mantequilla', desc: 'Hojaldrado en casa cada madrugada.', price: 8, cat: 'Pastelería', img: img('croissant'), unit: '1 unidad', tag: 'Recién horneado' },
  { id: 'brownie', name: 'Brownie de cacao', desc: 'Húmedo por dentro, con nueces.', price: 9, cat: 'Pastelería', img: img('brownie'), unit: '1 porción' },
  { id: 'galletas', name: 'Galletas con chispas', desc: 'Pack de tres, crocantes por fuera y suaves al centro.', price: 10, cat: 'Pastelería', img: img('galletas'), unit: '3 unidades' },
  { id: 'pan', name: 'Pan de masa madre', desc: 'Fermentación de 36 horas. Para llevar a casa.', price: 18, cat: 'Pastelería', img: img('pan-masa-madre'), unit: '800 g' },
  { id: 'grano-cajamarca', name: 'Cajamarca · Lavado', desc: 'Caramelo, mandarina y chocolate con leche.', price: 42, cat: 'Café en grano', img: img('bolsa-cafe'), unit: '250 g', tag: 'Tostado esta semana', notes: ['1 800 m s. n. m.', 'Caturra'] },
  { id: 'grano-cusco', name: 'Cusco · Natural', desc: 'Frutos rojos, panela y un final de vino.', price: 46, cat: 'Café en grano', img: img('granos'), unit: '250 g', notes: ['2 000 m s. n. m.', 'Bourbon'] },
];

export const featured = ['flat-white', 'v60', 'cold-brew', 'croissant'].map((id) => products.find((p) => p.id === id)!);
