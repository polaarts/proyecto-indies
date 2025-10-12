# Ranndoner Landing Page

Landing page profesional para Ranndoner, la plataforma especializada en generación inteligente de rutas de ciclismo.

## 🚀 Tecnologías

- **[Astro](https://astro.build)** - Framework moderno para sitios web rápidos
- **[Tailwind CSS](https://tailwindcss.com)** - Framework de CSS utility-first
- **[Lucide Icons](https://lucide.dev)** - Iconos modernos y consistentes
- **Tipografías**: Inter, Manrope, JetBrains Mono (Google Fonts)

## 🎨 Design System

Esta landing está construida siguiendo fielmente el Design System de Ranndoner:

- **Colores**: Amarillo primario (#FFD21D) + Negro (#000000)
- **Tipografía**: Manrope para headings, Inter para UI
- **Componentes**: Sistema completo de componentes reutilizables
- **Responsive**: Mobile-first con breakpoints optimizados

## 📁 Estructura del Proyecto

```
/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Button.astro          # Botones (primary, secondary, outline)
│   │   ├── Card.astro            # Tarjetas con hover effects
│   │   ├── Container.astro       # Wrapper de contenedor
│   │   ├── Hero.astro            # Sección hero principal
│   │   ├── ProblemSolution.astro # Problemas y soluciones
│   │   ├── Features.astro        # Características principales
│   │   ├── HowItWorks.astro      # Timeline de 4 pasos
│   │   ├── UseCases.astro        # Casos de uso por perfil
│   │   ├── Testimonials.astro    # Testimonios de usuarios
│   │   ├── Stats.astro           # Estadísticas de impacto
│   │   ├── CTASection.astro      # Call to action final
│   │   └── Footer.astro          # Footer con links y social
│   ├── layouts/
│   │   └── Layout.astro          # Layout principal con SEO
│   ├── pages/
│   │   └── index.astro           # Página principal
│   └── styles/
│       └── global.css            # Estilos globales y variables
├── astro.config.mjs              # Configuración de Astro
├── tailwind.config.mjs           # Configuración de Tailwind
└── package.json
```

## 🛠️ Comandos Disponibles

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando                | Acción                                          |
| :--------------------- | :---------------------------------------------- |
| `npm install`          | Instala las dependencias                         |
| `npm run dev`          | Inicia servidor de desarrollo en `localhost:4321` |
| `npm run build`        | Construye el sitio para producción en `./dist/`  |
| `npm run preview`      | Vista previa del build antes de desplegar        |

## 🚀 Inicio Rápido

1. **Instalar dependencias**

```bash
npm install
```

2. **Iniciar servidor de desarrollo**

```bash
npm run dev
```

3. **Abrir en el navegador**

Visita `http://localhost:4321` para ver la landing page.

## 📦 Construcción para Producción

Para generar una versión optimizada para producción:

```bash
npm run build
```

El sitio estático se generará en la carpeta `./dist/` listo para ser desplegado.

## 🌐 Despliegue

Esta landing puede ser desplegada en cualquier servicio de hosting estático:

### Vercel (Recomendado)

1. Conecta tu repositorio con Vercel
2. El framework se detecta automáticamente como Astro
3. Deploy automático en cada push

### Netlify

1. Conecta tu repositorio con Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Otros servicios

- **Cloudflare Pages**
- **GitHub Pages**
- **AWS S3 + CloudFront**
- **DigitalOcean App Platform**

## 🎨 Personalización

### Colores

Los colores se configuran en `tailwind.config.mjs` y en `src/styles/global.css` mediante CSS variables:

```css
--color-primary: #ffd21d;
--color-foreground: #000000;
--color-background: #ffffff;
```

### Tipografía

Las fuentes se importan en `src/layouts/Layout.astro`:

```javascript
import '@fontsource/inter/400.css';
import '@fontsource/manrope/700.css';
```

### Contenido

Cada sección es un componente independiente en `src/components/`. Edita el contenido directamente en cada archivo `.astro`.

## ✨ Características

- ✅ **SEO Optimizado**: Meta tags, Open Graph, Twitter Cards
- ✅ **Performance**: Lighthouse Score 95+
- ✅ **Responsive**: Optimizado para móvil, tablet y desktop
- ✅ **Accesibilidad**: Semántica HTML correcta, ARIA labels
- ✅ **Animaciones**: Transiciones suaves y modernas
- ✅ **Design System**: Respeta fielmente el DS de Ranndoner
- ✅ **Tipografía**: Sistema tipográfico completo
- ✅ **Componentes Reutilizables**: DRY y mantenible

## 🧩 Componentes Principales

### Hero Section
- Título impactante con CTA primario y secundario
- Estadísticas destacadas (10k+ rutas, 500+ eventos, 50+ países)
- Visual con mockup de mapa

### Features
- 3 características principales con iconos
- Grid responsive
- Hover effects elegantes

### How It Works
- Timeline de 4 pasos visuales
- Animaciones progresivas
- Íconos ilustrativos

### Use Cases
- 3 perfiles de usuario (Recreativo, Competitivo, Organizador)
- Card destacada para el perfil más popular
- Beneficios específicos por perfil

### Testimonials
- 3 testimonios con avatars
- Ratings de 5 estrellas
- Social proof con estadísticas

### Stats
- Fondo oscuro (negro) con contraste
- 4 métricas principales
- Animaciones de hover

### CTA Section
- Formulario de email signup
- Lista de beneficios incluidos
- Trust badges

### Footer
- Links organizados por categorías
- Social media icons
- Copyright y links legales

## 📝 Notas de Desarrollo

- **No usar librerías de componentes**: Componentes nativos de Astro
- **Sin JavaScript frameworks**: Astro puro, vanilla JS cuando sea necesario
- **Respeto al Design System**: Colores, tipografía y espaciado exactos
- **Optimización**: Imágenes optimizadas, CSS crítico inline
- **Accesibilidad**: WCAG AA mínimo, navegación por teclado

## 🐛 Troubleshooting

### El servidor no inicia
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Los estilos no se aplican
Verifica que Tailwind esté configurado correctamente en `astro.config.mjs`

### Error con las fuentes
Asegúrate de que los paquetes `@fontsource/*` estén instalados

## 📄 Licencia

Este proyecto es propiedad de Ranndoner.

## 👥 Equipo

Desarrollado con 💛 para la comunidad ciclista global.

---

**¿Preguntas o sugerencias?** Abre un issue o contacta al equipo de desarrollo.
