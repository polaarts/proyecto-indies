# Spacing

El sistema de espaciado de Ranndoner usa una escala consistente basada en múltiplos de 4px para crear ritmo visual y alineación perfecta.

## Filosofía

- **Base 4px**: Todos los espaciados son múltiplos de 4 para alineación pixel-perfect
- **Escala progresiva**: Los valores crecen de forma predecible
- **Consistencia**: Usa siempre estos valores, nunca espaciados arbitrarios
- **Respiración**: El espacio en blanco es tan importante como el contenido

## Escala de Espaciado

| Token | Valor | Rem | Uso Principal |
|-------|-------|-----|---------------|
| `0` | 0px | 0 | Sin espacio |
| `1` | 4px | 0.25rem | Separaciones mínimas, ajustes finos |
| `2` | 8px | 0.5rem | Espaciado entre elementos relacionados |
| `3` | 12px | 0.75rem | Padding interno pequeño |
| `4` | 16px | 1rem | Espaciado estándar base |
| `5` | 20px | 1.25rem | Separación entre grupos pequeños |
| `6` | 24px | 1.5rem | Padding de componentes medianos |
| `8` | 32px | 2rem | Separación entre secciones pequeñas |
| `10` | 40px | 2.5rem | Espaciado grande entre elementos |
| `12` | 48px | 3rem | Separación entre secciones medianas |
| `16` | 64px | 4rem | Separación entre secciones grandes |
| `20` | 80px | 5rem | Espaciado extra grande |
| `24` | 96px | 6rem | Separación entre bloques principales |
| `32` | 128px | 8rem | Márgenes de página |

## Uso por Contexto

### Componentes

#### Botones
```css
/* Padding interno */
.button-sm { padding: 8px 16px; }      /* 2-4 */
.button-md { padding: 12px 24px; }     /* 3-6 */
.button-lg { padding: 16px 32px; }     /* 4-8 */

/* Espaciado entre botones */
gap: 12px; /* 3 */
```

#### Cards
```css
/* Padding interno */
.card { padding: 24px; }               /* 6 */
.card-lg { padding: 32px; }            /* 8 */

/* Separación entre cards */
gap: 16px; /* 4 (grid compacto) */
gap: 24px; /* 6 (grid estándar) */
```

#### Forms
```css
/* Espaciado entre campos */
.form-field { margin-bottom: 20px; }   /* 5 */

/* Padding de inputs */
.input { padding: 12px 16px; }         /* 3-4 */

/* Separación entre label e input */
gap: 8px; /* 2 */
```

#### Navigation
```css
/* Padding de navbar */
.navbar { padding: 16px 24px; }        /* 4-6 */

/* Espaciado entre items */
gap: 24px; /* 6 */
```

### Layout

#### Secciones de Página
```css
/* Espaciado entre secciones principales */
.section { 
  padding-block: 80px;                 /* 20 */
  padding-inline: 24px;                /* 6 */
}

/* Secciones compactas */
.section-compact { 
  padding-block: 48px;                 /* 12 */
}

/* Secciones hero */
.section-hero { 
  padding-block: 128px;                /* 32 */
}
```

#### Contenedores
```css
/* Márgenes laterales */
.container-sm { padding-inline: 16px; } /* 4 */
.container-md { padding-inline: 24px; } /* 6 */
.container-lg { padding-inline: 32px; } /* 8 */
```

#### Grids
```css
/* Gap entre elementos */
.grid-tight { gap: 12px; }             /* 3 */
.grid-normal { gap: 24px; }            /* 6 */
.grid-loose { gap: 32px; }             /* 8 */
```

### Componentes Específicos de Ranndoner

#### Route Card
```css
.route-card {
  padding: 24px;                       /* 6 */
  gap: 16px;                           /* 4 - entre elementos internos */
}

.route-card-stats {
  gap: 20px;                           /* 5 - entre estadísticas */
}

.route-card-tags {
  gap: 8px;                            /* 2 - entre badges */
  margin-top: 16px;                    /* 4 */
}
```

#### Map View
```css
.map-container {
  padding: 16px;                       /* 4 */
}

.map-controls {
  gap: 12px;                           /* 3 */
  margin: 16px;                        /* 4 */
}
```

#### Profile Stats
```css
.profile-stats {
  gap: 32px;                           /* 8 - entre estadísticas principales */
}

.stat-item {
  gap: 8px;                            /* 2 - entre valor y label */
}
```

#### Event Card
```css
.event-card {
  padding: 32px;                       /* 8 */
  gap: 24px;                           /* 6 */
}

.event-details {
  gap: 12px;                           /* 3 */
}
```

## Stack Vertical (Spacing entre elementos)

### Títulos y Contenido
```css
/* Después de H1 */
margin-bottom: 24px;                   /* 6 */

/* Después de H2 */
margin-bottom: 20px;                   /* 5 */

/* Después de H3-H6 */
margin-bottom: 16px;                   /* 4 */

/* Entre párrafos */
margin-bottom: 16px;                   /* 4 */

/* Después de listas */
margin-bottom: 24px;                   /* 6 */
```

## Responsive Spacing

### Mobile (< 768px)
Reduce espaciados grandes en 25-50%:
```css
.section { 
  padding-block: 48px;                 /* En lugar de 80px */
}

.container { 
  padding-inline: 16px;                /* En lugar de 24px */
}
```

### Tablet (768px - 1024px)
Reduce espaciados grandes en 25%:
```css
.section { 
  padding-block: 64px;                 /* En lugar de 80px */
}
```

### Desktop (> 1024px)
Usa escala completa como está definida.

## Implementación

### CSS Variables
```css
:root {
  --space-0: 0;
  --space-1: 0.25rem;    /* 4px */
  --space-2: 0.5rem;     /* 8px */
  --space-3: 0.75rem;    /* 12px */
  --space-4: 1rem;       /* 16px */
  --space-5: 1.25rem;    /* 20px */
  --space-6: 1.5rem;     /* 24px */
  --space-8: 2rem;       /* 32px */
  --space-10: 2.5rem;    /* 40px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */
  --space-20: 5rem;      /* 80px */
  --space-24: 6rem;      /* 96px */
  --space-32: 8rem;      /* 128px */
}
```

### Tailwind Config
```javascript
module.exports = {
  theme: {
    spacing: {
      '0': '0',
      '1': '0.25rem',   // 4px
      '2': '0.5rem',    // 8px
      '3': '0.75rem',   // 12px
      '4': '1rem',      // 16px
      '5': '1.25rem',   // 20px
      '6': '1.5rem',    // 24px
      '8': '2rem',      // 32px
      '10': '2.5rem',   // 40px
      '12': '3rem',     // 48px
      '16': '4rem',     // 64px
      '20': '5rem',     // 80px
      '24': '6rem',     // 96px
      '32': '8rem',     // 128px
    },
  },
};
```

### Uso con Tailwind
```html
<!-- Padding -->
<div class="p-6">Padding de 24px</div>
<div class="px-4 py-6">Horizontal 16px, Vertical 24px</div>

<!-- Margin -->
<div class="mt-8 mb-12">Margin top 32px, bottom 48px</div>

<!-- Gap (Flexbox/Grid) -->
<div class="flex gap-4">Gap de 16px entre items</div>
<div class="grid gap-6">Gap de 24px en grid</div>
```

## Reglas de Uso

### ✅ Hacer
- Usa siempre valores de la escala
- Mantén consistencia en componentes similares
- Aumenta el espaciado en secciones importantes
- Reduce espaciado para agrupar elementos relacionados

### ❌ Evitar
- Valores arbitrarios (ej: 15px, 22px)
- Espaciados que no sean múltiplos de 4
- Espaciado excesivo que desperdiciu espacio
- Falta de espaciado que cause claustrofobia visual

## Principios de Aplicación

### Proximidad
Elementos relacionados deben estar más cerca entre sí que de elementos no relacionados.
```css
/* Bien */
.related-group { gap: 8px; }          /* Elementos dentro del grupo */
.between-groups { gap: 24px; }        /* Entre diferentes grupos */

/* Mal */
.all-same { gap: 16px; }              /* Todo con el mismo espaciado */
```

### Consistencia
Usa el mismo espaciado para elementos del mismo tipo.
```css
/* Bien */
.all-cards { gap: 24px; }

/* Mal */
.card-1 { margin-bottom: 20px; }
.card-2 { margin-bottom: 28px; }
```

### Jerarquía
Mayor espaciado = mayor importancia/separación conceptual.
```css
/* Jerarquía clara */
.section { padding: 80px 0; }         /* Secciones principales */
.subsection { padding: 48px 0; }      /* Subsecciones */
.component { padding: 24px; }         /* Componentes */
```

## Accesibilidad

- **Objetivos táctiles**: Mínimo 44x44px (usa padding de al menos 12px)
- **Separación**: Suficiente espacio entre elementos interactivos
- **Zoom**: Asegura que el espaciado escale correctamente hasta 200%
- **Foco visible**: Deja espacio para outline de foco (mínimo 2px)

## Ejemplos Prácticos

### Route List Item
```css
.route-item {
  padding: 24px;              /* 6 - padding interno */
  gap: 16px;                  /* 4 - entre thumbnail y contenido */
  margin-bottom: 12px;        /* 3 - entre items */
}

.route-item-content {
  gap: 12px;                  /* 3 - entre título y descripción */
}

.route-item-stats {
  gap: 20px;                  /* 5 - entre stats */
  margin-top: 16px;           /* 4 - separación del contenido */
}
```

### Filter Sidebar
```css
.filter-sidebar {
  padding: 24px;              /* 6 */
  gap: 32px;                  /* 8 - entre grupos de filtros */
}

.filter-group {
  gap: 12px;                  /* 3 - entre opciones */
}

.filter-group-title {
  margin-bottom: 16px;        /* 4 */
}
```

### Dashboard Layout
```css
.dashboard {
  padding: 32px;              /* 8 */
  gap: 24px;                  /* 6 - entre widgets */
}

.widget {
  padding: 24px;              /* 6 */
  gap: 16px;                  /* 4 - elementos internos */
}
```