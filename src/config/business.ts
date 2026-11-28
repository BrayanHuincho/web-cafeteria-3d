export const business = {
  name: 'Cumbre',
  tagline: 'Café de especialidad',
  whatsapp: '51999999999',
  phoneLabel: '999 999 999',
  email: 'hola@cumbre.cafe',
  instagram: 'https://instagram.com/',
  address: 'Av. Larco 742, Miraflores, Lima',
  mapsUrl: 'https://maps.google.com/?q=Av.+Larco+742+Miraflores+Lima',
  mapsEmbed: 'https://www.google.com/maps?q=Av.+Larco+742+Miraflores+Lima&output=embed',
  hours: {
    0: { open: 8, close: 14 },
    1: { open: 7, close: 21 },
    2: { open: 7, close: 21 },
    3: { open: 7, close: 21 },
    4: { open: 7, close: 21 },
    5: { open: 7, close: 22 },
    6: { open: 8, close: 22 },
  } as Record<number, { open: number; close: number } | null>,
} as const;

export type Business = typeof business;
