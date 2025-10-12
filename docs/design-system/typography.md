# Typography

El sistema tipográfico de Ranndoner equilibra legibilidad para datos técnicos (distancias, elevaciones) con personalidad para contenido editorial.

## Familias Tipográficas

### Primary Font: Inter
- **Uso**: Interfaz de usuario, datos, textos funcionales
- **Razón**: Excelente legibilidad en pantalla, amplio soporte de pesos, diseñada para UI
- **Weights disponibles**: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- **Fallback**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

### Secondary Font: Manrope
- **Uso**: Títulos grandes, headlines, contenido marketing
- **Razón**: Geométrica pero amigable, transmite modernidad y dinamismo
- **Weights disponibles**: 600 (SemiBold), 700 (Bold), 800 (ExtraBold)
- **Fallback**: `system-ui, sans-serif`

### Monospace Font: JetBrains Mono
- **Uso**: Coordenadas GPS, códigos, datos técnicos
- **Razón**: Claridad en números y código
- **Weights disponibles**: 400 (Regular), 500 (Medium)
- **Fallback**: `'Courier New', monospace`

## Escala Tipográfica

Usamos una escala modular con ratio 1.250 (Major Third)

### Display
- **font-size**: `72px` (4.5rem)
- **line-height**: `80px` (1.11)
- **font-weight**: 800 (ExtraBold)
- **font-family**: Manrope
- **Uso**: Landing pages, hero sections

### H1
- **font-size**: `56px` (3.5rem)
- **line-height**: `64px` (1.14)
- **font-weight**: 700 (Bold)
- **font-family**: Manrope
- **Uso**: Títulos principales de página

### H2
- **font-size**: `40px` (2.5rem)
- **line-height**: `48px` (1.2)
- **font-weight**: 700 (Bold)
- **font-family**: Manrope
- **Uso**: Secciones principales

### H3
- **font-size**: `32px` (2rem)
- **line-height**: `40px` (1.25)
- **font-weight**: 600 (SemiBold)
- **font-family**: Manrope
- **Uso**: Subsecciones, cards destacadas

### H4
- **font-size**: `24px` (1.5rem)
- **line-height**: `32px` (1.33)
- **font-weight**: 600 (SemiBold)
- **font-family**: Inter
- **Uso**: Títulos de componentes

### H5
- **font-size**: `20px` (1.25rem)
- **line-height**: `28px` (1.4)
- **font-weight**: 600 (SemiBold)
- **font-family**: Inter
- **Uso**: Subtítulos, labels importantes

### H6
- **font-size**: `18px` (1.125rem)
- **line-height**: `24px` (1.33)
- **font-weight**: 600 (SemiBold)
- **font-family**: Inter
- **Uso**: Headers de listas, grupos

### Body Large
- **font-size**: `18px` (1.125rem)
- **line-height**: `28px` (1.56)
- **font-weight**: 400 (Regular)
- **font-family**: Inter
- **Uso**: Leads, introducción de artículos

### Body
- **font-size**: `16px` (1rem)
- **line-height**: `24px` (1.5)
- **font-weight**: 400 (Regular)
- **font-family**: Inter
- **Uso**: Texto principal, párrafos estándar

### Body Small
- **font-size**: `14px` (0.875rem)
- **line-height**: `20px` (1.43)
- **font-weight**: 400 (Regular)
- **font-family**: Inter
- **Uso**: Texto secundario, descripciones

### Caption
- **font-size**: `12px` (0.75rem)
- **line-height**: `16px` (1.33)
- **font-weight**: 500 (Medium)
- **font-family**: Inter
- **Uso**: Labels, metadatos, timestamps

### Overline
- **font-size**: `12px` (0.75rem)
- **line-height**: `16px` (1.33)
- **font-weight**: 600 (SemiBold)
- **font-family**: Inter
- **letter-spacing**: `0.5px`
- **text-transform**: uppercase
- **Uso**: Etiquetas de categorías, tags

## Casos de Uso Específicos

### Datos de Ruta
```css
.route-distance {
  font-family: Inter;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
}

.route-unit {
  font-family: Inter;
  font-size: 16px;
  font-weight: 500;
  color: var(--color-muted);
}
```

### Estadísticas
```css
.stat-value {
  font-family: Inter;
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.stat-label {
  font-family: Inter;
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-muted);
}
```

### Coordenadas GPS
```css
.gps-coordinates {
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.02em;
}
```

### Badges de Dificultad
```css
.difficulty-badge {
  font-family: Inter;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
```

## Implementación

### CSS Variables
```css
:root {
  /* Font Families */
  --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-secondary: 'Manrope', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'Courier New', monospace;
  
  /* Font Sizes */
  --font-size-display: 4.5rem;    /* 72px */
  --font-size-h1: 3.5rem;         /* 56px */
  --font-size-h2: 2.5rem;         /* 40px */
  --font-size-h3: 2rem;           /* 32px */
  --font-size-h4: 1.5rem;         /* 24px */
  --font-size-h5: 1.25rem;        /* 20px */
  --font-size-h6: 1.125rem;       /* 18px */
  --font-size-body-lg: 1.125rem;  /* 18px */
  --font-size-body: 1rem;         /* 16px */
  --font-size-body-sm: 0.875rem;  /* 14px */
  --font-size-caption: 0.75rem;   /* 12px */
  
  /* Line Heights */
  --line-height-display: 1.11;
  --line-height-h1: 1.14;
  --line-height-h2: 1.2;
  --line-height-h3: 1.25;
  --line-height-h4: 1.33;
  --line-height-h5: 1.4;
  --line-height-h6: 1.33;
  --line-height-body-lg: 1.56;
  --line-height-body: 1.5;
  --line-height-body-sm: 1.43;
  --line-height-caption: 1.33;
  
  /* Font Weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;
  
  /* Letter Spacing */
  --letter-spacing-tight: -0.02em;
  --letter-spacing-normal: 0;
  --letter-spacing-wide: 0.02em;
  --letter-spacing-wider: 0.5px;
}
```

### Tailwind Config
```javascript
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        display: ['Manrope', ...defaultTheme.fontFamily.sans],
        mono: ['JetBrains Mono', ...defaultTheme.fontFamily.mono],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.11', fontWeight: '800' }],
        'h1': ['3.5rem', { lineHeight: '1.14', fontWeight: '700' }],
        'h2': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['2rem', { lineHeight: '1.25', fontWeight: '600' }],
        'h4': ['1.5rem', { lineHeight: '1.33', fontWeight: '600' }],
        'h5': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
        'h6': ['1.125rem', { lineHeight: '1.33', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.56' }],
        'body': ['1rem', { lineHeight: '1.5' }],
        'body-sm': ['0.875rem', { lineHeight: '1.43' }],
        'caption': ['0.75rem', { lineHeight: '1.33' }],
      },
    },
  },
};
```

## Reglas de Uso

### Jerarquía
- Usa un solo H1 por página
- Mantén la jerarquía secuencial (no saltes de H2 a H4)
- El tamaño no determina la jerarquía semántica

### Legibilidad
- Ancho máximo de línea: 75 caracteres para body text
- En fondos de color, asegura contraste mínimo 4.5:1
- Nunca uses menos de 14px para texto funcional

### Responsive
- En móvil, reduce display y h1 en 25%
- Mantén body text entre 14-16px en todos los dispositivos
- Ajusta line-height en pantallas pequeñas (+0.1)

### Performance
- Carga solo los weights necesarios
- Usa `font-display: swap` para evitar FOIT
- Considera subsetting para idiomas específicos

## Accesibilidad

- **Contraste**: Verifica siempre con WCAG AA (4.5:1 para texto normal)
- **Tamaño**: Mínimo 16px para texto de párrafo
- **Espaciado**: Permite zoom hasta 200% sin pérdida de contenido
- **Semántica**: Usa tags HTML apropiados (h1-h6, p, etc.)

## Recursos

### Google Fonts
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### npm packages
```bash
npm install @fontsource/inter @fontsource/manrope @fontsource/jetbrains-mono
```