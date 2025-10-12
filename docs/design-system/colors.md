# Color Palette

Esta es la paleta de colores oficial del proyecto. Utiliza estos valores en todo el desarrollo para mantener consistencia visual.

## Colores Base

### Primary
- **Variable**: `--color-primary`
- **Valor**: `#ffd21d`
- **Uso**: Color principal de la marca, botones primarios, elementos destacados

### Foreground
- **Variable**: `--color-foreground`
- **Valor**: `#000000`
- **Uso**: Texto principal, iconos, elementos de alto contraste

## Variaciones del Primary

### Primary Light
- **Variable**: `--color-primary-light`
- **Valor**: `#ffe766`
- **Uso**: Estados hover, elementos interactivos activos

### Primary Dark
- **Variable**: `--color-primary-dark`
- **Valor**: `#e6bd00`
- **Uso**: Estados pressed, énfasis adicional

### Primary Subtle
- **Variable**: `--color-primary-subtle`
- **Valor**: `#fff4cc`
- **Uso**: Fondos suaves, highlights, tarjetas destacadas

## Backgrounds y Superficies

### Background
- **Variable**: `--color-background`
- **Valor**: `#ffffff`
- **Uso**: Fondo principal de la aplicación

### Background Secondary
- **Variable**: `--color-background-secondary`
- **Valor**: `#f5f5f5`
- **Uso**: Fondos alternativos, secciones diferenciadas

### Background Tertiary
- **Variable**: `--color-background-tertiary`
- **Valor**: `#fafafa`
- **Uso**: Fondos de tarjetas, modales

## Bordes y Divisores

### Border
- **Variable**: `--color-border`
- **Valor**: `#e0e0e0`
- **Uso**: Bordes de inputs, divisores, separadores

### Border Strong
- **Variable**: `--color-border-strong`
- **Valor**: `#c0c0c0`
- **Uso**: Bordes con mayor énfasis

## Texto

### Muted
- **Variable**: `--color-muted`
- **Valor**: `#6b6b6b`
- **Uso**: Texto secundario, descripciones, metadatos

### Muted Foreground
- **Variable**: `--color-muted-foreground`
- **Valor**: `#9e9e9e`
- **Uso**: Texto deshabilitado, placeholders

## Colores de Estado

### Success
- **Variable**: `--color-success`
- **Valor**: `#22c55e`
- **Uso**: Mensajes de éxito, confirmaciones, estados positivos

### Error
- **Variable**: `--color-error`
- **Valor**: `#ef4444`
- **Uso**: Mensajes de error, validaciones fallidas, alertas críticas

### Warning
- **Variable**: `--color-warning`
- **Valor**: `#f59e0b`
- **Uso**: Advertencias, alertas de atención

### Info
- **Variable**: `--color-info`
- **Valor**: `#3b82f6`
- **Uso**: Mensajes informativos, tooltips, ayudas

## Colores Complementarios

### Accent
- **Variable**: `--color-accent`
- **Valor**: `#1d4ed8`
- **Uso**: Enlaces, elementos interactivos secundarios

### Secondary
- **Variable**: `--color-secondary`
- **Valor**: `#2d2d2d`
- **Uso**: Botones secundarios, texto sobre fondos claros

## Implementación

### CSS Variables
```css
:root {
  /* Base */
  --color-primary: #ffd21d;
  --color-foreground: #000000;
  
  /* Primary Variations */
  --color-primary-light: #ffe766;
  --color-primary-dark: #e6bd00;
  --color-primary-subtle: #fff4cc;
  
  /* Backgrounds */
  --color-background: #ffffff;
  --color-background-secondary: #f5f5f5;
  --color-background-tertiary: #fafafa;
  
  /* Borders */
  --color-border: #e0e0e0;
  --color-border-strong: #c0c0c0;
  
  /* Text */
  --color-muted: #6b6b6b;
  --color-muted-foreground: #9e9e9e;
  
  /* States */
  --color-success: #22c55e;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  --color-info: #3b82f6;
  
  /* Complementary */
  --color-accent: #1d4ed8;
  --color-secondary: #2d2d2d;
}
```

### Tailwind Config
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ffd21d',
          light: '#ffe766',
          dark: '#e6bd00',
          subtle: '#fff4cc',
        },
        foreground: '#000000',
        background: {
          DEFAULT: '#ffffff',
          secondary: '#f5f5f5',
          tertiary: '#fafafa',
        },
        border: {
          DEFAULT: '#e0e0e0',
          strong: '#c0c0c0',
        },
        muted: {
          DEFAULT: '#6b6b6b',
          foreground: '#9e9e9e',
        },
        success: '#22c55e',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6',
        accent: '#1d4ed8',
        secondary: '#2d2d2d',
      },
    },
  },
};
```

### JavaScript/TypeScript
```typescript
export const colors = {
  primary: {
    DEFAULT: '#ffd21d',
    light: '#ffe766',
    dark: '#e6bd00',
    subtle: '#fff4cc',
  },
  foreground: '#000000',
  background: {
    DEFAULT: '#ffffff',
    secondary: '#f5f5f5',
    tertiary: '#fafafa',
  },
  border: {
    DEFAULT: '#e0e0e0',
    strong: '#c0c0c0',
  },
  muted: {
    DEFAULT: '#6b6b6b',
    foreground: '#9e9e9e',
  },
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  accent: '#1d4ed8',
  secondary: '#2d2d2d',
} as const;
```

## Guías de Uso

### Botones
- **Primarios**: `background: primary`, `color: foreground`
- **Secundarios**: `background: secondary`, `color: background`
- **Hover primarios**: `background: primary-dark`
- **Disabled**: `background: muted-foreground`, `color: background`

### Inputs
- **Border normal**: `border`
- **Border focus**: `primary`
- **Border error**: `error`
- **Placeholder**: `muted-foreground`

### Tarjetas
- **Fondo**: `background` o `background-secondary`
- **Borde**: `border`
- **Texto principal**: `foreground`
- **Texto secundario**: `muted`

### Alertas
- **Success**: Fondo `success` con opacidad 10%, borde `success`, texto `foreground`
- **Error**: Fondo `error` con opacidad 10%, borde `error`, texto `foreground`
- **Warning**: Fondo `warning` con opacidad 10%, borde `warning`, texto `foreground`
- **Info**: Fondo `info` con opacidad 10%, borde `info`, texto `foreground`

## Accesibilidad

Todos los colores han sido seleccionados considerando:
- **Contraste WCAG AA**: Mínimo 4.5:1 para texto normal
- **Contraste WCAG AAA**: Mínimo 7:1 para texto importante
- El amarillo primary (#ffd21d) con foreground negro (#000000) tiene un ratio de contraste de aproximadamente 14:1

## Notas

- Evita usar colores que no estén en esta paleta
- Para variaciones de opacidad, usa rgba() o hsla() sobre estos valores base
- Mantén consistencia en el uso de cada color según su propósito definido
- Consulta con el equipo de diseño antes de agregar nuevos colores