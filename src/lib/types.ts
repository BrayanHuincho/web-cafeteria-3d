export type Category = 'Espresso' | 'Filtrados' | 'Fríos' | 'Sin café' | 'Pastelería' | 'Café en grano';

export interface Product {
  id: string;
  name: string;
  desc: string;
  price: number;
  cat: Category;
  img: string;
  unit: string;
  tag?: string;
  notes?: string[];
}
