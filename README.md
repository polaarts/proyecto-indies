# Ranndoner

### **El Problema**

Planificar una buena ruta ciclista es una pesadilla. Los ciclistas pierden horas buscando recorridos seguros y atractivos, terminando a menudo en rutas monótonas o peligrosas. Para los organizadores de eventos, los costos de exploración y la logística son un obstáculo gigante, mientras que las comunidades locales se pierden el potencial del turismo ciclista.

### **La Solución**

**Ranndoner**, una plataforma inteligente que genera rutas de ciclismo óptimas con un solo clic. El algoritmo crea recorridos a medida según el perfil y objetivos. Para organizadores, se ofrece una suite de planificación profesional que reduce costos y eleva la seguridad. Todo validado por la comunidad y con una capa de servicios de soporte para que la única preocupación sea pedalear.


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
│   ├── map.png
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Button.astro          # Botones (primary, secondary, outline)
│   │   ├── BentoGrid.astro       # Grid layout flexible
│   │   ├── Card.astro            # Tarjetas con hover effects
│   │   ├── Container.astro       # Wrapper de contenedor
│   │   ├── Hero.astro            # Sección hero principal
│   │   ├── ProblemSolution.astro # Problemas y soluciones
│   │   ├── Features.astro        # Características principales
│   │   ├── HowItWorks.astro      # Timeline de 4 pasos
│   │   ├── UseCases.astro        # Casos de uso por perfil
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