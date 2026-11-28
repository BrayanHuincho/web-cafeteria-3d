# Cumbre · Café de especialidad

**🌐 Ver sitio en vivo: [web-cafeteria-3d.vercel.app](https://web-cafeteria-3d.vercel.app)**

Sitio web para una cafetería de especialidad: carta, historia del origen del café y una superficie de café interactiva en 3D.

> **Nota:** este es un sitio de demostración y portafolio. El negocio, los precios, la dirección, el horario y los datos de contacto son **datos de ejemplo**.

![Vista previa](docs/preview.jpg)

## Características

- **Portada interactiva**: una superficie de café a pantalla completa hecha con un shader WebGL. El puntero deja ondas sobre la crema y, al hacer scroll, se vierte leche hasta formar un latte.
- **Carta** con filtro por categorías (espressos, filtrados, fríos, sin café, pastelería y café en grano). La categoría elegida queda guardada en el enlace.
- **Anatomía**: un vaso 3D que muestra de qué está hecha cada bebida, capa por capa, con mililitros, cafeína y calorías aproximadas. El vaso se puede girar arrastrándolo.
- **Origen**: fincas de procedencia, métodos de preparación y un cerro 3D con curvas de nivel y un altímetro que sigue el scroll.
- **Visítanos**: horario con el día actual resaltado, indicador de "Abierto ahora / Cerrado", mapa y contacto por WhatsApp.
- Scroll suave y animaciones de entrada que respetan la preferencia de *reducir movimiento*.
- Pantalla de carga breve que solo aparece al entrar al sitio o al recargar la página.
- Datos del negocio en un solo archivo (`src/config/business.ts`), así que el sitio se puede adaptar a otra cafetería.

## Tecnologías

| Paquete | Uso |
| --- | --- |
| [Astro](https://astro.build) 7 | Framework y generación del sitio estático |
| [Three.js](https://threejs.org) | Escenas 3D y shaders WebGL |
| [GSAP](https://gsap.com) | Animaciones |
| [Lenis](https://lenis.darkroom.engineering) | Scroll suave |
| TypeScript | Tipado del código |

## Estructura

```text
.
├── public/
│   └── img/              # Fotografías en WebP (img/t/ guarda las miniaturas de la carta)
├── src/
│   ├── components/       # Nav, Footer, Preloader, PageHead, ProductCard
│   ├── config/           # Datos del negocio (nombre, dirección, horario, contacto)
│   ├── data/             # Carta, anatomía de las bebidas y orígenes
│   ├── features/ui/      # Navegación e indicador de horario
│   ├── layouts/          # Layout base (SEO, fuentes, estilos globales)
│   ├── lib/              # Utilidades: DOM, formato, horarios, WhatsApp, tipos
│   ├── motion/           # Scroll suave y animaciones de entrada
│   ├── pages/            # index, carta, anatomia, origen, visitanos, 404
│   ├── scene/            # Escenas 3D: crema, vaso y cerro
│   └── styles/           # Estilos globales
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Cómo ejecutarlo

Necesitas Node.js 22.23 o superior.

```bash
npm install       # instala las dependencias
npm run dev       # servidor de desarrollo en http://localhost:4327
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve localmente la versión generada
```

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel, elige **Add New → Project** e importa el repositorio.
3. Revisa la configuración:
   - **Framework Preset:** Astro
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Pulsa **Deploy**.

El sitio es completamente estático, así que no necesita adaptador ni variables de entorno.

## Licencia

Distribuido bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE).

© 2026 Brayan Huincho
