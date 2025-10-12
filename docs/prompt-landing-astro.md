# Prompt para VS Code: Landing Page de Ranndoner en Astro

## Contexto del Proyecto

Soy el creador de **Ranndoner**, una plataforma especializada en generación inteligente de rutas de ciclismo. Necesito que construyas una landing page moderna y profesional usando **Astro** que respete completamente nuestro Design System.

## Información Clave del Proyecto

### Sobre Ranndoner
Ranndoner es una plataforma que utiliza algoritmos avanzados y datos geográficos para generar rutas óptimas de ciclismo, adaptadas a diferentes objetivos y perfiles de ciclistas. La plataforma incluye:

- **Generador inteligente de rutas** basado en algoritmos multi-parámetro
- **Ecosistema de soporte para ultra-distancia** con puntos de avituallamiento y zonas seguras
- **Herramientas para organizadores de eventos** con diseño asistido por IA
- **Módulo de validación comunitaria** con calificaciones y reportes en tiempo real
- **Perfiles personalizados** para ciclistas con seguimiento de entrenamientos
- **Motor de recomendaciones** que sugiere rutas según nivel y objetivos

### Propuesta de Valor
Reducir el 70% del tiempo de planificación, aumentar 40% la variedad de rutas exploradas, y mejorar la seguridad mediante información validada.

## Design System

Tengo un Design System completo en la carpeta `/docs/design-system/` con los siguientes archivos:

- `README.md` - Introducción y principios
- `colors.md` - Paleta de colores completa
- `typography.md` - Sistema tipográfico
- `spacing.md` - Escalas de espaciado
- `layout.md` - Grids y breakpoints
- `components.md` - Componentes UI
- `icons.md` - Sistema de iconografía
- `voice-and-tone.md` - Guías de comunicación
- `maps.md` - Visualización de mapas

También tengo un archivo `PROJECT-BRIEF.md` con información detallada del proyecto.

## Requisitos Técnicos

### Stack Tecnológico
- **Framework**: Astro 4.x
- **Styling**: Tailwind CSS
- **Iconos**: Lucide Icons (lucide-astro)
- **Tipografías**: Inter (UI), Manrope (Display), JetBrains Mono (Monospace)
- **Animaciones**: CSS nativo + View Transitions API de Astro

### Colores Principales
```css
--color-primary: #ffd21d (Amarillo brillante)
--color-foreground: #000000 (Negro)
--color-background: #ffffff (Blanco)
```

## Estructura de la Landing Page

### 1. Hero Section
- **Título principal**: Texto grande y atractivo usando Manrope Bold
- **Subtítulo**: Descripción concisa del valor de Ranndoner
- **CTA primario**: "Generar Mi Primera Ruta" (botón amarillo con negro)
- **CTA secundario**: "Ver Cómo Funciona" (botón outline)
- **Visual**: Mockup o ilustración de la app mostrando un mapa con una ruta
- **Estadísticas destacadas**: "10,000+ rutas generadas", "500+ eventos organizados", "50+ países"

### 2. Problema y Solución
- Presentar los **desafíos** que enfrentan ciclistas y organizadores
- Mostrar cómo **Ranndoner resuelve** cada problema
- Usar iconos de Lucide para cada punto
- Cards con hover effect elevando ligeramente

### 3. Features Principales
Grid de 3 columnas (responsive a 1 columna en móvil) con:

**Feature 1: Generador Inteligente**
- Icono: Zap o Sparkles
- Título: "Rutas Personalizadas en Segundos"
- Descripción: Algoritmos avanzados que crean la ruta perfecta según tu nivel y objetivos

**Feature 2: Seguridad Primero**
- Icono: Shield o ShieldCheck
- Título: "Información Validada por la Comunidad"
- Descripción: Calificaciones reales, reportes en tiempo real y alertas de tráfico

**Feature 3: Para Organizadores**
- Icono: Calendar o Users
- Título: "Organiza Eventos Profesionales"
- Descripción: Herramientas de planificación, simulación de flujo y gestión logística

### 4. Cómo Funciona (Timeline/Steps)
Proceso en 4 pasos visuales:
1. **Define tu perfil** - Nivel, objetivos, preferencias
2. **Genera tu ruta** - IA crea opciones personalizadas
3. **Revisa y ajusta** - Explora detalles, elevación, puntos de interés
4. **Pedalea con confianza** - Descarga GPS, comparte, disfruta

### 5. Casos de Uso / Público Objetivo
Cards con 3 perfiles:
- **Ciclistas Recreativos**: Descubre nuevas rutas seguras cerca de ti
- **Ciclistas Competitivos**: Entrena con rutas optimizadas para tus objetivos
- **Organizadores de Eventos**: Planifica gran fondos y competencias profesionales

### 6. Testimonios / Social Proof
- 2-3 testimonios con foto, nombre y ubicación
- Citas reales sobre cómo Ranndoner les ha ayudado
- Ratings visuales (estrellas)

### 7. Stats / Impacto
Grid de 4 estadísticas grandes:
- "10,000+ Rutas Generadas"
- "70% Menos Tiempo de Planificación"
- "500+ Eventos Organizados"
- "50+ Países Activos"

### 8. CTA Final
- Título motivador: "Empieza a Explorar Hoy"
- Descripción: "Únete a miles de ciclistas que ya confían en Ranndoner"
- Email input + Botón "Comenzar Gratis"
- Nota: "Sin tarjeta de crédito requerida"

### 9. Footer
- Logo de Ranndoner
- Links: Sobre Nosotros, Características, Precios, Blog, Contacto
- Social media icons: Instagram, Twitter, Strava, YouTube
- Legal: Términos, Privacidad, Cookies
- Copyright © 2025 Ranndoner

## Requisitos de Diseño

### Tipografía
```css
/* Headings */
font-family: 'Manrope', sans-serif;
h1: 56px (3.5rem), font-weight: 700
h2: 40px (2.5rem), font-weight: 700
h3: 32px (2rem), font-weight: 600

/* Body */
font-family: 'Inter', sans-serif;
body: 16px (1rem), line-height: 1.5
large: 18px (1.125rem), line-height: 1.56
```

### Espaciado
- Usa múltiplos de 4px
- Secciones: padding-block 80px (desktop), 48px (móvil)
- Gaps entre elementos: 24px estándar

### Colores
- Primary actions: Fondo amarillo (#ffd21d), texto negro
- Secondary actions: Outline negro, hover con fondo negro y texto blanco
- Backgrounds: Alterna entre blanco y gris muy claro (#f5f5f5)
- Texto: Negro principal (#000000), gris para secundario (#6b6b6b)

### Responsive
- Mobile: < 768px (stack vertical, padding reducido)
- Tablet: 768px - 1023px
- Desktop: > 1024px (max-width container de 1200px)

### Animaciones
- Hover en botones: Translate Y(-2px) + sombra
- Hover en cards: Border color a amarillo + elevación
- Scroll animations: Fade in + slide up usando Intersection Observer
- Smooth scroll entre secciones

## Instrucciones de Implementación

### 1. Setup del Proyecto
```bash
# Crear proyecto Astro
# Debe crear el proyecto en el directorio situado para no tener que hacer un cd ya que el repositorio ya esta creado.

# Instalar dependencias
npm install
npm install -D tailwindcss @astrojs/tailwind
npm install lucide-astro
npm install @fontsource/inter @fontsource/manrope @fontsource/jetbrains-mono
```

### 2. Configuración de Tailwind
- Crea `tailwind.config.mjs` con los colores, fuentes y espaciado del Design System
- Importa las fuentes en el layout principal
- Configura las CSS variables en el archivo global

### 3. Estructura de Archivos
```
src/
├── layouts/
│   └── Layout.astro (Layout principal con fuentes y meta tags)
├── components/
│   ├── Hero.astro
│   ├── Features.astro
│   ├── HowItWorks.astro
│   ├── UseCases.astro
│   ├── Testimonials.astro
│   ├── Stats.astro
│   ├── CTASection.astro
│   └── Footer.astro
├── pages/
│   └── index.astro (Página principal que importa todos los componentes)
└── styles/
    └── global.css
```

### 4. Componentes Requeridos
- Cada sección debe ser un componente Astro independiente
- Botón reutilizable con variantes (primary, secondary, outline)
- Card component con hover effects
- Container wrapper para mantener max-width consistente

### 5. Consideraciones Importantes

**Performance:**
- Imágenes optimizadas con `<Image />` de Astro
- Lazy loading para secciones below the fold
- Prefetch para navegación interna
- CSS crítico inline

**SEO:**
- Meta tags completos (title, description, og:image)
- Structured data (JSON-LD) para organización
- Sitemap automático
- Robots.txt

**Accesibilidad:**
- Semántica HTML correcta (header, nav, main, section, footer)
- ARIA labels donde sea necesario
- Contraste WCAG AA mínimo
- Focus visible en elementos interactivos
- Alt text descriptivo en imágenes

**Iconos:**
- Usa Lucide icons: MapPin, Zap, Shield, Users, Calendar, Heart, Star, Check, etc.
- Tamaño consistente: 24px (1.5rem) para features, 20px (1.25rem) para UI

## Output Esperado

Por favor genera:

1. ✅ **Estructura completa del proyecto** con todos los archivos necesarios
2. ✅ **Configuración de Tailwind** respetando el Design System
3. ✅ **Layout principal** con fuentes e imports
4. ✅ **Todos los componentes** de las secciones descritas
5. ✅ **Página index.astro** que integra todo
6. ✅ **Estilos globales** con CSS variables
7. ✅ **Responsive design** funcionando en mobile, tablet y desktop
8. ✅ **Animaciones suaves** y profesionales
9. ✅ **README.md** con instrucciones de desarrollo y despliegue

## Estilo y Tono

### Visual
- **Moderno y limpio**: Mucho espacio en blanco, sin saturación
- **Energético**: El amarillo debe usarse estratégicamente para destacar acciones
- **Profesional**: Transmite confianza y solidez
- **Dinámico**: Sugiere movimiento sin ser abrumador

### Copy
- **Directo y claro**: Sin jerga técnica innecesaria
- **Motivador**: Inspira a probar la plataforma
- **Enfocado en beneficios**: Qué gana el usuario, no solo features
- **Accesible**: Para ciclistas de todos los niveles

## Restricciones

- ❌ NO uses librerías de componentes como DaisyUI o similar
- ❌ NO uses JavaScript frameworks como React en Astro islands (usa vanilla JS si es necesario)
- ❌ NO ignores el Design System - respétalo completamente
- ❌ NO uses colores fuera de la paleta definida
- ❌ NO uses tipografías diferentes a Inter/Manrope/JetBrains Mono
- ✅ SÍ usa Astro puro con componentes .astro
- ✅ SÍ mantén el código limpio y bien comentado
- ✅ SÍ optimiza para Core Web Vitals

## Referencias

Antes de empezar, por favor:
1. Lee completamente `/docs/design-system/README.md`
2. Revisa `/docs/design-system/colors.md` para la paleta exacta
3. Consulta `/docs/design-system/typography.md` para tamaños y pesos
4. Revisa `/docs/design-system/components.md` para patrones de botones y cards
5. Lee `/docs/design-system/voice-and-tone.md` para el tono del copy
6. Consulta `/docs/project-brief.md` para entender el producto

## Preguntas para Aclarar (Si es necesario)

Si necesitas aclaraciones, pregunta sobre:
- ¿Preferencias de animaciones específicas?
- ¿Imágenes placeholder o usar ilustraciones SVG?
- ¿Incluir una sección de pricing?
- ¿Formulario de contacto funcional o solo UI?
- ¿Dark mode o solo light mode?

---

**Importante**: Este es un proyecto real y profesional. La calidad del código y el respeto al Design System son críticos. Tómate el tiempo necesario para hacerlo bien.

Por favor, comienza creando la estructura base del proyecto y luego construye componente por componente. Avísame cuando hayas terminado cada sección para que pueda revisar antes de continuar.