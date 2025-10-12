# Ranndoner Design System

Bienvenido al Design System de Ranndoner, la plataforma especializada en generación inteligente de rutas de ciclismo.

## 📋 Tabla de Contenidos

1. [Visión](#visión)
2. [Principios de Diseño](#principios-de-diseño)
3. [Estructura del Design System](#estructura-del-design-system)
4. [Quick Start](#quick-start)
5. [Guías de Uso](#guías-de-uso)
6. [Recursos](#recursos)

## Visión

Nuestro diseño refleja la energía, seguridad y profesionalismo que los ciclistas esperan. Combinamos la vitalidad del amarillo (#ffd21d) con la solidez del negro (#000000) para crear experiencias visuales que inspiran confianza y motivación.

## Principios de Diseño

### 1. Claridad ante todo
La información sobre rutas, distancias y elevaciones debe ser inmediatamente comprensible. Evitamos la complejidad visual innecesaria.

### 2. Energía y dinamismo
Nuestro diseño transmite movimiento y acción, reflejando la naturaleza activa del ciclismo.

### 3. Confiabilidad
Los usuarios confían en nosotros para su seguridad. Nuestro diseño debe transmitir precisión y profesionalismo.

### 4. Accesibilidad universal
Diseñamos para todos los ciclistas, desde principiantes hasta profesionales, en cualquier dispositivo y condición de luz.

## Estructura del Design System

### Fundamentos
- **[Colors](./colors.md)** - Paleta completa de colores (Amarillo primario #ffd21d, Negro #000000 + variaciones)
- **[Typography](./typography.md)** - Sistema tipográfico (Inter, Manrope, JetBrains Mono)
- **[Spacing](./spacing.md)** - Escala de espaciado basada en 4px
- **[Layout](./layout.md)** - Grids, breakpoints y estructura responsive

### Componentes
- **[Components](./components.md)** - Biblioteca completa de componentes UI reutilizables
  - Botones (Primary, Secondary, Outline, Ghost)
  - Cards (Base, Route, Event)
  - Forms (Input, Select, Checkbox, Toggle)
  - Badges (Dificultad, Estado)
  - Modals, Dropdowns, Tooltips
  - Progress Indicators
  - Y más...
- **[Icons](./icons.md)** - Sistema de iconografía usando Lucide Icons
- **[Maps](./maps.md)** - Guías para visualización de mapas y rutas (Mapbox/Leaflet)

### Contenido
- **[Voice & Tone](./voice-and-tone.md)** - Guías de comunicación y escritura
- **[Implementation Guide](./implementation-guide.md)** - Guía práctica de implementación

## Quick Start

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/ranndoner/design-system.git

# Instalar dependencias
npm install

# Iniciar Storybook
npm run storybook
```

### Uso Básico

```jsx
import { Button, Card, Badge } from '@ranndoner/ui';
import { MapPin, Heart } from 'lucide-react';

function RouteCard() {
  return (
    <Card hover>
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-semibold">Valle del Maipo</h3>
        <Badge variant="moderate">Media</Badge>
      </div>
      
      <div className="flex gap-4 mt-4">
        <span className="flex items-center gap-2">
          <MapPin size={16} /> 45.2 km
        </span>
      </div>
      
      <Button variant="primary" className="mt-4">
        <Heart size={16} />
        Guardar Ruta
      </Button>
    </Card>
  );
}
```

### Configuración de Tailwind

```javascript
// tailwind.config.js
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
        // ... más colores
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        display: ['Manrope', ...defaultTheme.fontFamily.sans],
      },
    },
  },
};
```

## Guías de Uso

### Para Diseñadores
1. Revisa los [principios de diseño](#principios-de-diseño) antes de crear nuevas interfaces
2. Usa los componentes definidos en [Components](./components.md) antes de crear nuevos
3. Consulta [Colors](./colors.md) y [Typography](./typography.md) para mantener consistencia
4. Documenta cualquier variación o nuevo patrón en el sistema
5. Usa [Figma](link-to-figma) para diseños colaborativos

### Para Desarrolladores
1. Implementa usando las variables CSS y clases de Tailwind definidas
2. Reutiliza componentes existentes de `@ranndoner/ui`
3. Sigue la [Implementation Guide](./implementation-guide.md) para setup
4. Consulta los ejemplos de código en cada sección
5. Escribe tests para nuevos componentes

### Para Product Managers
1. Usa este sistema como referencia para especificaciones
2. Asegúrate que nuevas features se alineen con los [principios](#principios-de-diseño)
3. Comunica requisitos usando el vocabulario del design system
4. Consulta [Voice & Tone](./voice-and-tone.md) para copy y mensajes

### Para Redactores
1. Lee [Voice & Tone](./voice-and-tone.md) para entender nuestra voz
2. Usa el vocabulario definido consistentemente
3. Adapta el tono según el contexto (onboarding, errores, éxito, etc.)
4. Mantén los mensajes claros, concisos y accionables

## Stack Tecnológico

Este design system está diseñado para ser implementado con:

- **React** 18+ (Framework principal)
- **Tailwind CSS** 3+ (Styling)
- **Lucide React** (Iconografía)
- **Mapbox GL JS** (Mapas)
- **Inter, Manrope, JetBrains Mono** (Tipografías)

### Dependencias Opcionales
- **React Query** - Manejo de estado del servidor
- **React Hook Form** + **Zod** - Manejo de formularios
- **Framer Motion** - Animaciones avanzadas
- **Chart.js** - Gráficos de elevación

## Versionado

**Versión actual: 1.0.0**

Seguimos Semantic Versioning:
- **Major (x.0.0)**: Cambios que rompen compatibilidad
- **Minor (0.x.0)**: Nuevos componentes o features
- **Patch (0.0.x)**: Correcciones y mejoras menores

### Changelog

#### v1.0.0 (Octubre 2025)
- ✨ Release inicial del Design System
- 🎨 Paleta de colores completa
- 📝 Sistema tipográfico
- 🧩 Biblioteca de componentes base
- 🗺️ Guías de mapas
- 📖 Documentación completa

## Contribuir

### Proponer Cambios
1. Crea un issue describiendo el cambio propuesto
2. Discute con el equipo de diseño (#design-system en Slack)
3. Documenta el cambio siguiendo el formato existente
4. Actualiza ejemplos de código y visuales
5. Crea un Pull Request

### Agregar Componentes
1. Asegúrate que el componente no existe
2. Define casos de uso claros
3. Crea variantes necesarias (primary, secondary, etc.)
4. Documenta estados (default, hover, active, disabled, error)
5. Incluye ejemplos de implementación y código
6. Agrega tests unitarios
7. Crea story de Storybook

### Reportar Issues
- Usa las [plantillas de issues](link-to-templates)
- Incluye capturas de pantalla si es relevante
- Describe el comportamiento esperado vs actual
- Menciona versión del design system

## Recursos

### Documentación
- 📘 **Docs completas**: [docs.ranndoner.com/design-system](link)
- 🎨 **Figma**: [Archivo de diseño](link-to-figma)
- 📚 **Storybook**: [Componentes interactivos](link-to-storybook)

### Repositorios
- 💻 **Design System**: [github.com/ranndoner/design-system](link)
- 🚀 **App Principal**: [github.com/ranndoner/app](link)

### Comunicación
- 💬 **Slack**: #design-system
- 📧 **Email**: design@ranndoner.com
- 🐛 **Issues**: [GitHub Issues](link)

### Referencias Externas
- **Tailwind CSS**: https://tailwindcss.com
- **Lucide Icons**: https://lucide.dev
- **Mapbox**: https://docs.mapbox.com
- **React**: https://react.dev

## Licencia

Este Design System es propiedad de Ranndoner y es de uso interno.

---

**Última actualización**: Octubre 2025  
**Mantenido por**: Equipo de Design de Ranndoner  
**Versión**: 1.0.0** para tokens de diseño
- **Tailwind CSS** para utility classes
- **React/Vue** para componentes
- **SVG** para iconografía
- **Mapbox/Leaflet** para visualización de mapas

## Versionado

Versión actual: **1.0.0**

Seguimos Semantic Versioning:
- **Major**: Cambios que rompen compatibilidad
- **Minor**: Nuevos componentes o features
- **Patch**: Correcciones y mejoras menores

## Contribuir

### Proponer cambios
1. Crea un issue describiendo el cambio propuesto
2. Discute con el equipo de diseño
3. Documenta el cambio siguiendo el formato existente
4. Actualiza ejemplos de código y visuales

### Agregar componentes
1. Asegúrate que el componente no existe
2. Define casos de uso claros
3. Crea variantes necesarias
4. Documenta estados (default, hover, active, disabled)
5. Incluye ejemplos de implementación

## Recursos

- **Figma**: [Link al archivo de diseño]
- **Storybook**: [Link a componentes en Storybook]
- **Repositorio**: [Link al repo del proyecto]

## Contacto

Para preguntas sobre el design system:
- **Slack**: #design-system
- **Email**: design@ranndoner.com

---

Última actualización: Octubre 2025