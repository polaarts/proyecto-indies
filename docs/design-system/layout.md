# Layout

El sistema de layout de Ranndoner proporciona una estructura flexible y responsive para organizar contenido de forma consistente en todas las pantallas.

## Breakpoints

Sistema de breakpoints mobile-first basado en dispositivos comunes.

| Nombre | Tamaño | Uso |
|--------|--------|-----|
| `xs` | 0px - 479px | Móviles pequeños |
| `sm` | 480px - 767px | Móviles grandes |
| `md` | 768px - 1023px | Tablets |
| `lg` | 1024px - 1279px | Laptops |
| `xl` | 1280px - 1535px | Desktops |
| `2xl` | 1536px+ | Pantallas grandes |

### Implementación CSS
```css
:root {
  --breakpoint-xs: 0;
  --breakpoint-sm: 480px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}

/* Media Queries */
@media (min-width: 480px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### Tailwind Config
```javascript
module.exports = {
  theme: {
    screens: {
      'sm': '480px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
  },
};
```

## Containers

Contenedores centrados con anchos máximos para diferentes breakpoints.

### Container Standard
```css
.container {
  width: 100%;
  margin-inline: auto;
  padding-inline: 16px; /* xs-sm */
}

@media (min-width: 480px) {
  .container { padding-inline: 24px; }
}

@media (min-width: 768px) {
  .container { 
    max-width: 720px;
    padding-inline: 24px;
  }
}

@media (min-width: 1024px) {
  .container { 
    max-width: 960px;
    padding-inline: 32px;
  }
}

@media (min-width: 1280px) {
  .container { 
    max-width: 1200px;
    padding-inline: 32px;
  }
}

@media (min-width: 1536px) {
  .container { 
    max-width: 1440px;
    padding-inline: 40px;
  }
}
```

### Container Variants

#### Full Width
```css
.container-full {
  width: 100%;
  max-width: 100%;
  padding-inline: 16px;
}
```

#### Narrow (Para contenido de lectura)
```css
.container-narrow {
  max-width: 768px;
  margin-inline: auto;
  padding-inline: 24px;
}
```

#### Wide (Para dashboards)
```css
.container-wide {
  max-width: 1600px;
  margin-inline: auto;
  padding-inline: 32px;
}
```

## Grid System

Sistema de grid flexible de 12 columnas.

### Grid Base
```css
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}

/* Responsive */
@media (max-width: 767px) {
  .grid { 
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .grid { 
    grid-template-columns: repeat(8, 1fr);
    gap: 20px;
  }
}
```

### Column Spans
```css
.col-1 { grid-column: span 1; }
.col-2 { grid-column: span 2; }
.col-3 { grid-column: span 3; }
.col-4 { grid-column: span 4; }
.col-5 { grid-column: span 5; }
.col-6 { grid-column: span 6; }
.col-7 { grid-column: span 7; }
.col-8 { grid-column: span 8; }
.col-9 { grid-column: span 9; }
.col-10 { grid-column: span 10; }
.col-11 { grid-column: span 11; }
.col-12 { grid-column: span 12; }

/* Full width en móvil */
@media (max-width: 767px) {
  [class*="col-"] { grid-column: span 4; }
}
```

### Grid Gaps
```css
.grid-gap-sm { gap: 12px; }    /* Compacto */
.grid-gap-md { gap: 24px; }    /* Estándar */
.grid-gap-lg { gap: 32px; }    /* Amplio */
```

## Layout Patterns

### App Shell (Para aplicación principal)
```css
.app-shell {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "sidebar main";
  grid-template-columns: 280px 1fr;
  grid-template-rows: 72px 1fr;
  min-height: 100vh;
}

.app-header { grid-area: header; }
.app-sidebar { grid-area: sidebar; }
.app-main { grid-area: main; }

/* Responsive */
@media (max-width: 1023px) {
  .app-shell {
    grid-template-areas:
      "header"
      "main";
    grid-template-columns: 1fr;
    grid-template-rows: 72px 1fr;
  }
  
  .app-sidebar {
    position: fixed;
    transform: translateX(-100%);
    transition: transform 0.3s;
  }
  
  .app-sidebar.open {
    transform: translateX(0);
  }
}
```

### Dashboard Layout
```css
.dashboard-layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  padding: 32px;
}

@media (max-width: 767px) {
  .dashboard-layout {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 16px;
  }
}
```

### Two Column (Contenido + Sidebar)
```css
.two-column {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
  align-items: start;
}

@media (max-width: 1023px) {
  .two-column {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
```

### Three Column (Dashboard)
```css
.three-column {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 1023px) {
  .three-column {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767px) {
  .three-column {
    grid-template-columns: 1fr;
  }
}
```

### Card Grid (Rutas, eventos)
```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

@media (max-width: 767px) {
  .card-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
```

## Layouts Específicos de Ranndoner

### Route Explorer Layout
```css
.route-explorer {
  display: grid;
  grid-template-areas:
    "filters map"
    "list map";
  grid-template-columns: 400px 1fr;
  grid-template-rows: auto 1fr;
  height: calc(100vh - 72px);
}

.route-filters { grid-area: filters; }
.route-list { grid-area: list; overflow-y: auto; }
.route-map { grid-area: map; position: sticky; top: 72px; }

@media (max-width: 1023px) {
  .route-explorer {
    grid-template-areas:
      "filters"
      "list"
      "map";
    grid-template-columns: 1fr;
    grid-template-rows: auto auto 400px;
    height: auto;
  }
  
  .route-map { position: relative; top: 0; }
}
```

### Route Detail Layout
```css
.route-detail {
  display: grid;
  grid-template-areas:
    "hero hero"
    "info map"
    "elevation elevation"
    "details details";
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.route-hero { grid-area: hero; }
.route-info { grid-area: info; }
.route-map { grid-area: map; }
.route-elevation { grid-area: elevation; }
.route-details { grid-area: details; }

@media (max-width: 1023px) {
  .route-detail {
    grid-template-areas:
      "hero"
      "map"
      "info"
      "elevation"
      "details";
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
```

### Event Organizer Dashboard
```css
.organizer-dashboard {
  display: grid;
  grid-template-areas:
    "stats stats stats"
    "routes participants map"
    "routes participants map";
  grid-template-columns: 1fr 1fr 1fr;
  gap: 24px;
}

.dashboard-stats { grid-area: stats; }
.dashboard-routes { grid-area: routes; }
.dashboard-participants { grid-area: participants; }
.dashboard-map { grid-area: map; }

@media (max-width: 1279px) {
  .organizer-dashboard {
    grid-template-areas:
      "stats stats"
      "routes participants"
      "map map";
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 767px) {
  .organizer-dashboard {
    grid-template-areas:
      "stats"
      "routes"
      "participants"
      "map";
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
```

### Profile Layout
```css
.profile-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 32px;
  align-items: start;
}

.profile-sidebar { 
  position: sticky;
  top: 88px;
}

.profile-content { 
  display: grid;
  gap: 24px;
}

@media (max-width: 1023px) {
  .profile-layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .profile-sidebar {
    position: relative;
    top: 0;
  }
}
```

## Z-Index Scale

Escala consistente para manejo de capas.

```css
:root {
  --z-base: 0;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-fixed: 300;
  --z-modal-backdrop: 400;
  --z-modal: 500;
  --z-popover: 600;
  --z-tooltip: 700;
  --z-notification: 800;
}
```

### Uso
```css
.header { z-index: var(--z-sticky); }
.dropdown-menu { z-index: var(--z-dropdown); }
.modal-backdrop { z-index: var(--z-modal-backdrop); }
.modal { z-index: var(--z-modal); }
.tooltip { z-index: var(--z-tooltip); }
```

## Aspect Ratios

Proporciones comunes para imágenes y contenedores.

```css
.aspect-square { aspect-ratio: 1 / 1; }      /* 1:1 - Avatares */
.aspect-video { aspect-ratio: 16 / 9; }      /* 16:9 - Videos */
.aspect-wide { aspect-ratio: 21 / 9; }       /* 21:9 - Hero images */
.aspect-portrait { aspect-ratio: 3 / 4; }    /* 3:4 - Tarjetas */
.aspect-map { aspect-ratio: 4 / 3; }         /* 4:3 - Mapas */
```

### Uso con imágenes
```html
<div class="aspect-video">
  <img src="route.jpg" class="w-full h-full object-cover" alt="Ruta">
</div>
```

## Flexbox Utilities

Patrones comunes de flexbox.

```css
/* Stack vertical con gap */
.flex-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Centrado completo */
.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Espaciado entre elementos */
.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Wrap responsive */
.flex-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
```

## Max Widths

Anchos máximos para diferentes tipos de contenido.

```css
:root {
  --max-width-xs: 320px;    /* Narrow forms */
  --max-width-sm: 480px;    /* Small containers */
  --max-width-md: 768px;    /* Reading content */
  --max-width-lg: 1024px;   /* Standard content */
  --max-width-xl: 1280px;   /* Wide content */
  --max-width-2xl: 1536px;  /* Extra wide */
  --max-width-full: 100%;   /* Full width */
}
```

### Uso
```css
.prose { max-width: var(--max-width-md); }
.form-narrow { max-width: var(--max-width-sm); }
.dashboard { max-width: var(--max-width-2xl); }
```

## Sticky Elements

Elementos que se mantienen visibles al hacer scroll.

```css
/* Header sticky */
.header-sticky {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
}

/* Sidebar sticky */
.sidebar-sticky {
  position: sticky;
  top: 88px; /* Altura del header + padding */
  height: calc(100vh - 88px);
  overflow-y: auto;
}

/* Map sticky */
.map-sticky {
  position: sticky;
  top: 88px;
  height: calc(100vh - 88px);
}
```

## Safe Areas (Para móviles)

Manejo de notch y áreas seguras en móviles.

```css
.safe-area {
  padding-top: env(safe-area-inset-top);
  padding-right: env(safe-area-inset-right);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
}

/* Para fixed elements */
.fixed-bottom {
  position: fixed;
  bottom: env(safe-area-inset-bottom);
}
```

## Reglas de Uso

### ✅ Hacer
- Usa containers para centrar contenido
- Mantén consistencia en breakpoints
- Usa grid para layouts complejos
- Flexbox para componentes lineales
- Considera mobile-first siempre

### ❌ Evitar
- Anchos fijos en píxeles
- Layouts que no sean responsive
- Demasiados niveles de anidamiento
- Ignorar safe areas en móviles
- Z-index arbitrarios

## Ejemplos Prácticos

### Layout completo de página
```html
<div class="app-shell">
  <header class="app-header header-sticky">
    <div class="container">
      <!-- Header content -->
    </div>
  </header>
  
  <aside class="app-sidebar">
    <!-- Navigation -->
  </aside>
  
  <main class="app-main">
    <div class="container">
      <div class="grid">
        <div class="col-12 col-lg-8">
          <!-- Main content -->
        </div>
        <div class="col-12 col-lg-4">
          <!-- Sidebar -->
        </div>
      </div>
    </div>
  </main>
</div>
```

### Card grid responsive
```html
<div class="container">
  <div class="card-grid">
    <article class="route-card">...</article>
    <article class="route-card">...</article>
    <article class="route-card">...</article>
  </div>
</div>
```

## Accesibilidad

- **Landmarks**: Usa semantic HTML (header, nav, main, aside, footer)
- **Skip links**: Proporciona navegación por teclado
- **Focus visible**: Asegura que el foco sea visible en todos los breakpoints
- **Touch targets**: Mínimo 44x44px en móviles
- **Scroll**: Mantén áreas de scroll accesibles con teclado