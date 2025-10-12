# Icons

Sistema de iconografía para Ranndoner. Usamos **Lucide Icons** como biblioteca principal por su claridad, consistencia y amplia colección.

## Principios

- **Claridad**: Los iconos deben ser reconocibles instantáneamente
- **Consistencia**: Mismo estilo visual en todos los iconos
- **Simplicidad**: Formas simples y directas
- **Escalabilidad**: Deben verse bien en todos los tamaños

## Biblioteca

### Primary: Lucide Icons
- **URL**: https://lucide.dev
- **Estilo**: Outline, stroke-based
- **Stroke width**: 2px
- **License**: ISC (Open Source)

```bash
npm install lucide-react
```

```javascript
import { MapPin, Heart, Settings } from 'lucide-react';
```

## Tamaños

```css
:root {
  --icon-xs: 12px;
  --icon-sm: 16px;
  --icon-md: 20px;
  --icon-lg: 24px;
  --icon-xl: 32px;
  --icon-2xl: 48px;
}
```

| Tamaño | Píxeles | Uso |
|--------|---------|-----|
| `xs` | 12px | Badges, tags inline |
| `sm` | 16px | Inputs, labels, botones pequeños |
| `md` | 20px | Botones estándar, navegación |
| `lg` | 24px | Headings, títulos de secciones |
| `xl` | 32px | Features, destacados |
| `2xl` | 48px | Empty states, illustrations |

## Uso en React

```jsx
import { MapPin } from 'lucide-react';

// Tamaño estándar
<MapPin size={20} />

// Con color
<MapPin size={20} color="#ffd21d" />

// Con stroke personalizado
<MapPin size={20} strokeWidth={2.5} />

// Con clase CSS
<MapPin size={20} className="text-primary" />
```

## Uso en HTML/CSS

```html
<svg 
  class="icon icon-md"
  xmlns="http://www.w3.org/2000/svg" 
  width="20" 
  height="20" 
  viewBox="0 0 24 24" 
  fill="none" 
  stroke="currentColor" 
  stroke-width="2" 
  stroke-linecap="round" 
  stroke-linejoin="round"
>
  <!-- Path del icono -->
</svg>
```

```css
.icon {
  display: inline-block;
  vertical-align: middle;
  color: currentColor;
}

.icon-xs { width: 12px; height: 12px; }
.icon-sm { width: 16px; height: 16px; }
.icon-md { width: 20px; height: 20px; }
.icon-lg { width: 24px; height: 24px; }
.icon-xl { width: 32px; height: 32px; }
.icon-2xl { width: 48px; height: 48px; }
```

## Catálogo de Iconos por Categoría

### Navegación y Acciones
| Icono | Nombre | Uso |
|-------|--------|-----|
| `Menu` | Menú hamburguesa | Abrir navegación móvil |
| `X` | Cerrar | Cerrar modales, menús |
| `ChevronDown` | Flecha abajo | Dropdowns, acordeones |
| `ChevronRight` | Flecha derecha | Navegación, siguientes pasos |
| `ArrowLeft` | Flecha izquierda | Regresar, anterior |
| `ArrowRight` | Flecha derecha | Siguiente, continuar |
| `Home` | Inicio | Página principal |
| `Search` | Búsqueda | Input de búsqueda |
| `Filter` | Filtros | Abrir filtros |
| `Settings` | Configuración | Ajustes, preferencias |

### Rutas y Mapas
| Icono | Nombre | Uso |
|-------|--------|-----|
| `MapPin` | Marcador de mapa | Ubicaciones, puntos |
| `Map` | Mapa | Vista de mapa |
| `Navigation` | Navegación | Direcciones, GPS |
| `Route` | Ruta | Rutas de ciclismo |
| `Compass` | Brújula | Orientación |
| `Mountain` | Montaña | Elevación, terreno montañoso |
| `TrendingUp` | Subida | Pendiente ascendente |
| `TrendingDown` | Bajada | Pendiente descendente |
| `Activity` | Actividad | Perfil de elevación |
| `MapPinned` | Pin fijo | Punto de interés fijo |

### Ciclismo
| Icono | Nombre | Uso |
|-------|--------|-----|
| `Bike` | Bicicleta | Ciclismo general |
| `Timer` | Cronómetro | Tiempo, duración |
| `Gauge` | Velocímetro | Velocidad |
| `Zap` | Rayo | Potencia, energía |
| `Heart` | Corazón | Frecuencia cardíaca, favoritos |
| `Target` | Objetivo | Metas, objetivos |
| `Award` | Premio | Logros, certificados |
| `Trophy` | Trofeo | Competencias, ganadores |
| `Flag` | Bandera | Meta, fin de ruta |
| `Calendar` | Calendario | Eventos, fechas |

### Usuario y Social
| Icono | Nombre | Uso |
|-------|--------|-----|
| `User` | Usuario | Perfil de usuario |
| `Users` | Usuarios | Grupo, comunidad |
| `UserPlus` | Agregar usuario | Seguir, invitar |
| `Share2` | Compartir | Compartir contenido |
| `MessageCircle` | Mensaje | Comentarios, chat |
| `Bell` | Campana | Notificaciones |
| `Star` | Estrella | Favoritos, ratings |
| `ThumbsUp` | Me gusta | Likes, reacciones |
| `Eye` | Ver | Visualizaciones |
| `Camera` | Cámara | Fotos, galería |

### Datos y Estadísticas
| Icono | Nombre | Uso |
|-------|--------|-----|
| `BarChart3` | Gráfico de barras | Estadísticas |
| `LineChart` | Gráfico de líneas | Progreso, tendencias |
| `PieChart` | Gráfico circular | Distribución |
| `TrendingUp` | Tendencia positiva | Mejora, crecimiento |
| `Percent` | Porcentaje | Métricas porcentuales |
| `Hash` | Número | Estadísticas numéricas |
| `FileText` | Documento | Reportes |
| `Download` | Descargar | Exportar datos |
| `Upload` | Subir | Importar datos |

### Estados y Feedback
| Icono | Nombre | Uso |
|-------|--------|-----|
| `Check` | Check | Éxito, completado |
| `CheckCircle` | Check circular | Confirmación |
| `X` | X | Error, cancelar |
| `XCircle` | X circular | Error grave |
| `AlertCircle` | Alerta circular | Advertencia |
| `Info` | Información | Info, ayuda |
| `HelpCircle` | Ayuda | Preguntas, tooltips |
| `Loader` | Cargando | Loading spinner |
| `Clock` | Reloj | Tiempo, historial |
| `Bookmark` | Marcador | Guardados |

### Archivo y Gestión
| Icono | Nombre | Uso |
|-------|--------|-----|
| `Edit` | Editar | Modificar |
| `Trash2` | Eliminar | Borrar |
| `Copy` | Copiar | Duplicar |
| `Save` | Guardar | Persistir cambios |
| `Plus` | Más | Agregar nuevo |
| `Minus` | Menos | Remover |
| `MoreVertical` | Más opciones | Menú de opciones |
| `MoreHorizontal` | Más opciones | Menú horizontal |
| `Grid` | Cuadrícula | Vista de grid |
| `List` | Lista | Vista de lista |

### Dificultad y Terreno
| Icono | Nombre | Uso |
|-------|--------|-----|
| `CircleDot` | Punto | Dificultad muy fácil |
| `Circle` | Círculo | Dificultad fácil |
| `Triangle` | Triángulo | Dificultad media |
| `Square` | Cuadrado | Dificultad alta |
| `Diamond` | Diamante | Dificultad extrema |
| `Waves` | Ondas | Terreno ondulado |
| `Mountain` | Montaña | Terreno montañoso |
| `Wind` | Viento | Condiciones climáticas |
| `Sun` | Sol | Clima soleado |
| `Cloud` | Nube | Clima nublado |

## Colores de Iconos

```css
/* Colores por contexto */
.icon-primary { color: var(--color-primary); }
.icon-foreground { color: var(--color-foreground); }
.icon-muted { color: var(--color-muted); }
.icon-success { color: var(--color-success); }
.icon-warning { color: var(--color-warning); }
.icon-error { color: var(--color-error); }
.icon-info { color: var(--color-info); }

/* En fondos oscuros */
.icon-on-dark { color: var(--color-background); }
```

## Iconos con Badge

```html
<div class="icon-with-badge">
  <Bell size={20} />
  <span class="icon-badge">3</span>
</div>
```

```css
.icon-with-badge {
  position: relative;
  display: inline-block;
}

.icon-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  
  font-size: 10px;
  font-weight: 600;
  
  background: var(--color-error);
  color: var(--color-background);
  border-radius: 8px;
  border: 2px solid var(--color-background);
}
```

## Iconos Animados

```css
/* Spinner */
.icon-spin {
  animation: icon-spin 1s linear infinite;
}

@keyframes icon-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Pulse */
.icon-pulse {
  animation: icon-pulse 2s ease-in-out infinite;
}

@keyframes icon-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Bounce */
.icon-bounce {
  animation: icon-bounce 1s ease-in-out infinite;
}

@keyframes icon-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
```

## Iconos en Botones

```html
<!-- Icono a la izquierda -->
<button class="btn-primary">
  <MapPin size={16} />
  <span>Ver en Mapa</span>
</button>

<!-- Solo icono -->
<button class="btn-icon">
  <Heart size={20} />
</button>

<!-- Icono a la derecha -->
<button class="btn-primary">
  <span>Siguiente</span>
  <ArrowRight size={16} />
</button>
```

```css
.btn-icon {
  width: 40px;
  height: 40px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
```

## Custom Icons (Marca Ranndoner)

Para iconos específicos de la marca que no existan en Lucide:

```html
<svg 
  class="icon-custom icon-ranndoner"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
>
  <!-- Diseño custom del logo o icono específico -->
</svg>
```

### Logo Icon
```html
<svg class="icon-logo" viewBox="0 0 32 32">
  <!-- Path del logo simplificado para usar como icono -->
  <circle cx="16" cy="16" r="14" fill="var(--color-primary)"/>
  <path d="M..." fill="var(--color-foreground)"/>
</svg>
```

## Guías de Uso

### ✅ Hacer
- Usa iconos que refuercen el texto, no lo reemplacen
- Mantén consistencia en el tamaño dentro de un contexto
- Usa `currentColor` para heredar el color del texto
- Proporciona tooltips en iconos sin texto
- Usa stroke width consistente (2px por defecto)

### ❌ Evitar
- Mezclar estilos de iconos (outline con filled)
- Iconos demasiado pequeños (< 12px)
- Iconos sin significado claro
- Sobrecarga de iconos en una vista
- Iconos decorativos sin valor funcional

## Accesibilidad

### ARIA Labels
```jsx
// Con texto visible
<button>
  <MapPin size={16} aria-hidden="true" />
  <span>Ver Mapa</span>
</button>

// Solo icono
<button aria-label="Agregar a favoritos">
  <Heart size={20} />
</button>

// Icono decorativo
<div>
  <Star size={16} aria-hidden="true" />
  <span>4.5 estrellas</span>
</div>
```

### Roles
```html
<!-- Icono interactivo -->
<button role="button" aria-label="Cerrar">
  <X size={20} />
</button>

<!-- Icono informativo -->
<span role="img" aria-label="Advertencia">
  <AlertCircle size={20} />
</span>
```

## Ejemplos de Uso en Contexto

### Stats Display
```jsx
<div className="stat-card">
  <Activity className="icon-muted" size={24} />
  <div className="stat-value">142 km</div>
  <div className="stat-label">Distancia Total</div>
</div>
```

### Navigation Item
```jsx
<a href="/routes" className="nav-item">
  <Route size={20} />
  <span>Rutas</span>
</a>
```

### Route Card
```jsx
<div className="route-card">
  <div className="route-stats">
    <span>
      <MapPin size={16} className="icon-muted" />
      <span>45.2 km</span>
    </span>
    <span>
      <TrendingUp size={16} className="icon-muted" />
      <span>850 m</span>
    </span>
    <span>
      <Clock size={16} className="icon-muted" />
      <span>2h 30m</span>
    </span>
  </div>
</div>
```

### Empty State
```jsx
<div className="empty-state">
  <MapPin size={48} className="icon-muted" />
  <h3>No hay rutas guardadas</h3>
  <p>Comienza explorando rutas en el mapa</p>
  <button className="btn-primary">
    <Plus size={16} />
    <span>Explorar Rutas</span>
  </button>
</div>
```

### Alert
```jsx
<div className="alert alert-warning">
  <AlertCircle size={20} />
  <div>
    <strong>Precaución</strong>
    <p>Esta ruta incluye tramos de carretera con tráfico pesado</p>
  </div>
</div>
```

## Icon Grid Reference

```jsx
// Para documentación interna
import * as Icons from 'lucide-react';

const iconList = [
  'MapPin', 'Route', 'Navigation', 'Bike', 'Heart',
  'User', 'Settings', 'Search', 'Bell', 'Star',
  // ... más iconos
];

<div className="icon-grid">
  {iconList.map(name => {
    const Icon = Icons[name];
    return (
      <div className="icon-grid-item">
        <Icon size={24} />
        <span>{name}</span>
      </div>
    );
  })}
</div>
```

```css
.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
}

.icon-grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 12px;
  text-align: center;
}
```

## Performance

### Tree Shaking
```javascript
// ✅ Importa solo lo necesario
import { MapPin, Heart, Settings } from 'lucide-react';

// ❌ No importes todo
import * as Icons from 'lucide-react';
```

### SVG Sprite (Alternativa)
Para proyectos que necesiten optimización extrema:

```html
<!-- sprite.svg -->
<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
  <symbol id="icon-map-pin" viewBox="0 0 24 24">
    <path d="..."/>
  </symbol>
  <symbol id="icon-heart" viewBox="0 0 24 24">
    <path d="..."/>
  </symbol>
</svg>

<!-- Uso -->
<svg class="icon icon-md">
  <use href="#icon-map-pin"/>
</svg>
```

## Recursos

- **Lucide Icons**: https://lucide.dev
- **Icon Library**: https://lucide.dev/icons
- **React Package**: https://www.npmjs.com/package/lucide-react
- **Vue Package**: https://www.npmjs.com/package/lucide-vue-next
- **Figma Plugin**: Buscar "Lucide Icons" en Figma Community