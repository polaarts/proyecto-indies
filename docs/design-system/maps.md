# Maps

Sistema de visualización de mapas y rutas para Ranndoner. Los mapas son el corazón de la aplicación y deben ser claros, informativos y fáciles de usar.

## Plataforma de Mapas

### Primary: Mapbox
- **Razón**: Personalización completa, rendimiento excelente, estilo moderno
- **Plan recomendado**: Mapbox Standard
- **SDK**: Mapbox GL JS

```bash
npm install mapbox-gl
```

### Alternative: Leaflet + OpenStreetMap
- **Para**: Proyectos con restricciones de costo
- **Ventaja**: Open source, sin límites de uso

```bash
npm install leaflet
```

## Estilos de Mapa

### Light Mode (Default)
```javascript
const mapStyle = {
  version: 8,
  sources: {
    'mapbox': {
      type: 'vector',
      url: 'mapbox://mapbox.mapbox-streets-v8'
    }
  },
  layers: [
    // Personalización con colores de Ranndoner
  ]
}
```

### Dark Mode
Para uso nocturno o en condiciones de baja luz.

```javascript
const darkMapStyle = {
  // Estilo oscuro con acentos en amarillo primario
}
```

### Satellite Mode
Para visualización de terreno real.

```javascript
mapboxgl.setStyle('mapbox://styles/mapbox/satellite-streets-v12');
```

## Colores de Mapa

### Elementos del Mapa

```css
:root {
  /* Rutas */
  --map-route-primary: #ffd21d;        /* Ruta activa */
  --map-route-secondary: #e6bd00;      /* Ruta hover */
  --map-route-completed: #22c55e;      /* Ruta completada */
  --map-route-planned: #3b82f6;        /* Ruta planificada */
  --map-route-alternative: #9e9e9e;    /* Rutas alternativas */
  
  /* Marcadores */
  --map-marker-start: #22c55e;         /* Punto de inicio */
  --map-marker-end: #ef4444;           /* Punto de fin */
  --map-marker-poi: #3b82f6;           /* Punto de interés */
  --map-marker-water: #06b6d4;         /* Puntos de agua */
  --map-marker-food: #f59e0b;          /* Puntos de comida */
  
  /* Zonas */
  --map-zone-highlight: rgba(255, 210, 29, 0.2);
  --map-zone-danger: rgba(239, 68, 68, 0.2);
  --map-zone-restricted: rgba(0, 0, 0, 0.1);
}
```

## Visualización de Rutas

### Configuración de Línea

```javascript
map.addLayer({
  id: 'route',
  type: 'line',
  source: 'route',
  layout: {
    'line-join': 'round',
    'line-cap': 'round'
  },
  paint: {
    'line-color': '#ffd21d',
    'line-width': [
      'interpolate',
      ['linear'],
      ['zoom'],
      10, 3,
      15, 6,
      18, 10
    ],
    'line-opacity': 0.8
  }
});
```

### Estados de Ruta

#### Ruta Activa
```javascript
'line-color': '#ffd21d',
'line-width': 6,
'line-opacity': 1
```

#### Ruta Hover
```javascript
'line-color': '#e6bd00',
'line-width': 8,
'line-opacity': 1
```

#### Ruta Completada
```javascript
'line-color': '#22c55e',
'line-width': 6,
'line-opacity': 0.7,
'line-dasharray': [1, 0]
```

#### Ruta Alternativa
```javascript
'line-color': '#9e9e9e',
'line-width': 4,
'line-opacity': 0.5,
'line-dasharray': [2, 2]
```

### Dirección de Ruta

Indicadores de dirección para mostrar el sentido de la ruta:

```javascript
map.addLayer({
  id: 'route-arrows',
  type: 'symbol',
  source: 'route',
  layout: {
    'symbol-placement': 'line',
    'symbol-spacing': 100,
    'icon-image': 'arrow',
    'icon-size': 0.8,
    'icon-rotate': 90,
    'icon-rotation-alignment': 'map',
    'icon-allow-overlap': true,
    'icon-ignore-placement': true
  }
});
```

## Marcadores

### Tipos de Marcadores

#### Inicio y Fin
```javascript
// Marcador de Inicio
const startMarker = new mapboxgl.Marker({
  color: '#22c55e',
  scale: 1.2
})
  .setLngLat([lng, lat])
  .addTo(map);

// Marcador de Fin
const endMarker = new mapboxgl.Marker({
  color: '#ef4444',
  scale: 1.2
})
  .setLngLat([lng, lat])
  .addTo(map);
```

#### Marcadores Custom
```html
<div class="custom-marker marker-poi">
  <svg class="marker-icon">
    <MapPin />
  </svg>
  <div class="marker-label">Mirador</div>
</div>
```

```css
.custom-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.custom-marker:hover {
  transform: scale(1.1);
}

.marker-icon {
  width: 32px;
  height: 32px;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
}

.marker-label {
  margin-top: 4px;
  padding: 4px 8px;
  background: white;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.marker-poi .marker-icon {
  color: #3b82f6;
}

.marker-water .marker-icon {
  color: #06b6d4;
}

.marker-food .marker-icon {
  color: #f59e0b;
}
```

### Clusters de Marcadores

Para muchos puntos en el mapa:

```javascript
map.addSource('points', {
  type: 'geojson',
  data: points,
  cluster: true,
  clusterMaxZoom: 14,
  clusterRadius: 50
});

// Círculos de cluster
map.addLayer({
  id: 'clusters',
  type: 'circle',
  source: 'points',
  filter: ['has', 'point_count'],
  paint: {
    'circle-color': [
      'step',
      ['get', 'point_count'],
      '#ffd21d', 10,
      '#f59e0b', 20,
      '#ef4444'
    ],
    'circle-radius': [
      'step',
      ['get', 'point_count'],
      20, 10,
      30, 20,
      40
    ]
  }
});

// Números en clusters
map.addLayer({
  id: 'cluster-count',
  type: 'symbol',
  source: 'points',
  filter: ['has', 'point_count'],
  layout: {
    'text-field': '{point_count_abbreviated}',
    'text-font': ['Inter SemiBold'],
    'text-size': 14
  },
  paint: {
    'text-color': '#000000'
  }
});
```

## Popups

### Popup de Ruta
```javascript
const popup = new mapboxgl.Popup({
  closeButton: true,
  closeOnClick: false,
  maxWidth: '320px',
  className: 'route-popup'
})
  .setLngLat([lng, lat])
  .setHTML(`
    <div class="popup-content">
      <h3 class="popup-title">Valle del Maipo</h3>
      <div class="popup-stats">
        <span><MapPin size={16} /> 45.2 km</span>
        <span><TrendingUp size={16} /> 850 m</span>
        <span><Clock size={16} /> 2h 30m</span>
      </div>
      <button class="btn-primary btn-sm">Ver Detalles</button>
    </div>
  `)
  .addTo(map);
```

```css
.route-popup {
  font-family: var(--font-primary);
}

.route-popup .mapboxgl-popup-content {
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.route-popup .mapboxgl-popup-close-button {
  font-size: 20px;
  padding: 8px;
  color: var(--color-muted);
}

.popup-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}

.popup-stats {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  font-size: 14px;
}

.popup-stats span {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-muted);
}
```

## Perfil de Elevación

### Integración con el Mapa

```html
<div class="elevation-profile-container">
  <div id="map" class="map-view"></div>
  <div class="elevation-profile">
    <canvas id="elevation-chart"></canvas>
  </div>
</div>
```

```css
.elevation-profile-container {
  display: grid;
  grid-template-rows: 1fr auto;
  height: 100vh;
}

.map-view {
  width: 100%;
  height: 100%;
}

.elevation-profile {
  height: 200px;
  background: var(--color-background);
  border-top: 1px solid var(--color-border);
  padding: 16px;
}
```

### Sincronización Mapa-Perfil

```javascript
// Al hacer hover en el perfil, mostrar punto en el mapa
elevationChart.options.onHover = (event, activeElements) => {
  if (activeElements.length > 0) {
    const index = activeElements[0].index;
    const point = routePoints[index];
    
    // Actualizar marcador en el mapa
    hoverMarker.setLngLat([point.lng, point.lat]);
  }
};

// Al hacer hover en el mapa, actualizar perfil
map.on('mousemove', 'route', (e) => {
  const coordinates = e.lngLat;
  const closestPoint = findClosestPoint(coordinates, routePoints);
  
  // Actualizar tooltip en el perfil
  elevationChart.tooltip.setActiveElements([
    { datasetIndex: 0, index: closestPoint.index }
  ]);
  elevationChart.update();
});
```

## Controles del Mapa

### Controles Estándar

```javascript
// Zoom controls
map.addControl(new mapboxgl.NavigationControl(), 'top-right');

// Geolocación
map.addControl(new mapboxgl.GeolocateControl({
  positionOptions: {
    enableHighAccuracy: true
  },
  trackUserLocation: true,
  showUserHeading: true
}), 'top-right');

// Escala
map.addControl(new mapboxgl.ScaleControl({
  maxWidth: 100,
  unit: 'metric'
}), 'bottom-left');

// Fullscreen
map.addControl(new mapboxgl.FullscreenControl(), 'top-right');
```

### Controles Custom

```html
<div class="map-controls">
  <button class="map-control-btn" title="Centrar en mi ubicación">
    <Navigation size={20} />
  </button>
  
  <button class="map-control-btn" title="Vista satélite">
    <Satellite size={20} />
  </button>
  
  <button class="map-control-btn" title="Capas">
    <Layers size={20} />
  </button>
  
  <div class="map-control-divider"></div>
  
  <button class="map-control-btn" title="Zoom in">
    <Plus size={20} />
  </button>
  
  <button class="map-control-btn" title="Zoom out">
    <Minus size={20} />
  </button>
</div>
```

```css
.map-controls {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 10;
}

.map-control-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  cursor: pointer;
  
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.map-control-btn:hover {
  background: var(--color-background-secondary);
  border-color: var(--color-foreground);
}

.map-control-btn:active {
  transform: scale(0.95);
}

.map-control-divider {
  height: 1px;
  background: var(--color-border);
  margin: 4px 8px;
}
```

## Capas de Información

### Toggle de Capas

```html
<div class="map-layers-panel">
  <h3>Capas del Mapa</h3>
  
  <label class="layer-toggle">
    <input type="checkbox" checked>
    <span>Rutas Populares</span>
  </label>
  
  <label class="layer-toggle">
    <input type="checkbox">
    <span>Puntos de Avituallamiento</span>
  </label>
  
  <label class="layer-toggle">
    <input type="checkbox">
    <span>Zonas de Tráfico Pesado</span>
  </label>
  
  <label class="layer-toggle">
    <input type="checkbox">
    <span>Eventos Próximos</span>
  </label>
</div>
```

```css
.map-layers-panel {
  position: absolute;
  top: 16px;
  left: 16px;
  width: 280px;
  
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.map-layers-panel h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
}

.layer-toggle {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  cursor: pointer;
  font-size: 14px;
}

.layer-toggle input[type="checkbox"] {
  width: 18px;
  height: 18px;
}
```

### Visualización de Capas

```javascript
// Puntos de avituallamiento
map.addLayer({
  id: 'water-points',
  type: 'symbol',
  source: 'points',
  filter: ['==', 'type', 'water'],
  layout: {
    'icon-image': 'water-icon',
    'icon-size': 0.8,
    'icon-allow-overlap': true
  }
});

// Zonas de tráfico
map.addLayer({
  id: 'traffic-zones',
  type: 'fill',
  source: 'zones',
  filter: ['==', 'type', 'heavy-traffic'],
  paint: {
    'fill-color': '#ef4444',
    'fill-opacity': 0.15
  }
});

// Heatmap de rutas populares
map.addLayer({
  id: 'route-heatmap',
  type: 'heatmap',
  source: 'routes',
  paint: {
    'heatmap-weight': [
      'interpolate',
      ['linear'],
      ['get', 'popularity'],
      0, 0,
      100, 1
    ],
    'heatmap-color': [
      'interpolate',
      ['linear'],
      ['heatmap-density'],
      0, 'rgba(33,102,172,0)',
      0.2, 'rgb(103,169,207)',
      0.4, 'rgb(209,229,240)',
      0.6, 'rgb(253,219,199)',
      0.8, 'rgb(239,138,98)',
      1, 'rgb(178,24,43)'
    ]
  }
});
```

## Modo de Dibujo

Para que usuarios creen rutas manualmente:

```javascript
import MapboxDraw from '@mapbox/mapbox-gl-draw';

const draw = new MapboxDraw({
  displayControlsDefault: false,
  controls: {
    line_string: true,
    trash: true
  },
  styles: [
    {
      id: 'gl-draw-line',
      type: 'line',
      filter: ['all', ['==', '$type', 'LineString']],
      paint: {
        'line-color': '#ffd21d',
        'line-width': 4
      }
    },
    {
      id: 'gl-draw-polygon-and-line-vertex-halo-active',
      type: 'circle',
      filter: ['all', ['==', 'meta', 'vertex'], ['==', '$type', 'Point']],
      paint: {
        'circle-radius': 8,
        'circle-color': '#ffd21d'
      }
    }
  ]
});

map.addControl(draw, 'top-left');
```

## Visualización de Dificultad

Código de color por dificultad en el mapa:

```javascript
map.addLayer({
  id: 'routes-by-difficulty',
  type: 'line',
  source: 'routes',
  paint: {
    'line-color': [
      'match',
      ['get', 'difficulty'],
      'easy', '#22c55e',
      'moderate', '#f59e0b',
      'hard', '#ef4444',
      'extreme', '#000000',
      '#9e9e9e' // default
    ],
    'line-width': 5,
    'line-opacity': 0.7
  }
});
```

## Responsive Design

### Mobile
```css
@media (max-width: 767px) {
  .map-controls {
    bottom: 16px;
    top: auto;
    flex-direction: row;
  }
  
  .map-control-divider {
    width: 1px;
    height: auto;
    margin: 8px 4px;
  }
  
  .map-layers-panel {
    left: 0;
    right: 0;
    width: auto;
    border-radius: 12px 12px 0 0;
    bottom: 0;
    top: auto;
  }
  
  .elevation-profile {
    height: 150px;
  }
}
```

### Touch Gestures
```javascript
map.touchZoomRotate.enableRotation();
map.dragRotate.disable();

// Prevenir zoom con doble tap en áreas específicas
map.on('dblclick', (e) => {
  if (e.originalEvent.target.classList.contains('prevent-zoom')) {
    e.preventDefault();
  }
});
```

## Performance

### Lazy Loading de Tiles
```javascript
map.on('idle', () => {
  const bounds = map.getBounds();
  loadRoutesInBounds(bounds);
});
```

### Throttling de Eventos
```javascript
import { throttle } from 'lodash';

const updateMarkers = throttle(() => {
  // Actualizar marcadores visibles
}, 300);

map.on('move', updateMarkers);
```

### Simplificación de Geometrías
```javascript
import simplify from 'simplify-js';

// Simplificar rutas complejas
const simplifiedRoute = simplify(routePoints, 0.0001, true);
```

## Accesibilidad

### Controles con Keyboard
```javascript
document.querySelectorAll('.map-control-btn').forEach(btn => {
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    }
  });
});
```

### ARIA Labels
```html
<button 
  class="map-control-btn" 
  aria-label="Centrar mapa en mi ubicación"
  role="button"
>
  <Navigation size={20} aria-hidden="true" />
</button>
```

### Alto Contraste
```css
@media (prefers-contrast: high) {
  .map-control-btn {
    border-width: 2px;
    border-color: var(--color-foreground);
  }
  
  .route-popup .mapboxgl-popup-content {
    border: 2px solid var(--color-foreground);
  }
}
```

## Offline Support

### Cache de Tiles
```javascript
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}

// En sw.js
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('tiles.mapbox.com')) {
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request);
      })
    );
  }
});
```

### Indicador de Conectividad
```html
<div class="map-offline-indicator">
  <WifiOff size={16} />
  <span>Modo sin conexión</span>
</div>
```

```css
.map-offline-indicator {
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  
  background: var(--color-warning);
  color: var(--color-background);
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

## Exportación de Mapas

### Captura de Screenshot
```javascript
const captureMap = () => {
  const canvas = map.getCanvas();
  const dataURL = canvas.toDataURL('image/png');
  
  const link = document.createElement('a');
  link.download = 'route-map.png';
  link.href = dataURL;
  link.click();
};
```

### Exportar a PDF
```javascript
import jsPDF from 'jspdf';

const exportToPDF = () => {
  const canvas = map.getCanvas();
  const imgData = canvas.toDataURL('image/png');
  
  const pdf = new jsPDF('landscape');
  pdf.addImage(imgData, 'PNG', 10, 10, 280, 180);
  pdf.save('route-map.pdf');
};
```

## Reglas de Uso

### ✅ Hacer
- Mantener zoom inicial en nivel que muestre toda la ruta
- Usar colores consistentes para tipos de rutas
- Proporcionar controles claros y accesibles
- Optimizar rendimiento con simplificación
- Incluir indicadores de carga

### ❌ Evitar
- Sobrecargar el mapa con demasiados marcadores
- Colores que no contrasten con el fondo
- Animaciones excesivas que distraigan
- Ignorar estados de carga y error
- Popups sin información útil

## Testing

### Verificación de Carga
```javascript
map.on('load', () => {
  console.log('✓ Mapa cargado correctamente');
});

map.on('error', (e) => {
  console.error('✗ Error al cargar mapa:', e);
});
```

### Verificación de Bounds
```javascript
const validateBounds = (route) => {
  const bounds = new mapboxgl.LngLatBounds();
  route.coordinates.forEach(coord => {
    bounds.extend(coord);
  });
  return bounds;
};
```

## Recursos

- **Mapbox GL JS**: https://docs.mapbox.com/mapbox-gl-js
- **Mapbox Studio**: https://studio.mapbox.com (Para estilos custom)
- **Leaflet**: https://leafletjs.com
- **Turf.js**: https://turfjs.org (Análisis geoespacial)
- **Mapbox Draw**: https://github.com/mapbox/mapbox-gl-draw