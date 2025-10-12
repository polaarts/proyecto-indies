# Components

Biblioteca de componentes UI reutilizables de Ranndoner. Cada componente incluye variantes, estados y ejemplos de implementación.

## Buttons

### Variants

#### Primary Button
```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  
  font-family: var(--font-primary);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  text-decoration: none;
  
  background: var(--color-primary);
  color: var(--color-foreground);
  
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 210, 29, 0.3);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:disabled {
  background: var(--color-muted-foreground);
  cursor: not-allowed;
  transform: none;
}
```

#### Secondary Button
```css
.btn-secondary {
  background: var(--color-secondary);
  color: var(--color-background);
}

.btn-secondary:hover {
  background: var(--color-foreground);
}
```

#### Outline Button
```css
.btn-outline {
  background: transparent;
  border: 2px solid var(--color-foreground);
  color: var(--color-foreground);
}

.btn-outline:hover {
  background: var(--color-foreground);
  color: var(--color-background);
}
```

#### Ghost Button
```css
.btn-ghost {
  background: transparent;
  color: var(--color-foreground);
}

.btn-ghost:hover {
  background: var(--color-background-secondary);
}
```

### Sizes

```css
.btn-sm {
  padding: 8px 16px;
  font-size: 14px;
}

.btn-md {
  padding: 12px 24px;
  font-size: 16px;
}

.btn-lg {
  padding: 16px 32px;
  font-size: 18px;
}
```

### With Icons

```html
<button class="btn-primary">
  <svg><!-- icon --></svg>
  <span>Generar Ruta</span>
</button>

<button class="btn-primary btn-icon-only">
  <svg><!-- icon --></svg>
</button>
```

## Cards

### Base Card
```css
.card {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;
}

.card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}
```

### Route Card
```css
.route-card {
  display: grid;
  grid-template-areas:
    "image"
    "content"
    "stats";
  gap: 16px;
}

.route-card-image {
  grid-area: image;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
}

.route-card-content {
  grid-area: content;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.route-card-title {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}

.route-card-description {
  font-size: 14px;
  color: var(--color-muted);
  line-height: 1.5;
}

.route-card-stats {
  grid-area: stats;
  display: flex;
  gap: 20px;
}

.route-card-stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}

.route-card-stat-icon {
  width: 16px;
  height: 16px;
  color: var(--color-muted);
}

.route-card-stat-value {
  font-weight: 600;
  color: var(--color-foreground);
}

.route-card-stat-label {
  color: var(--color-muted);
}
```

### Event Card
```css
.event-card {
  padding: 32px;
  border-left: 4px solid var(--color-primary);
}

.event-card-date {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px;
  background: var(--color-primary-subtle);
  border-radius: 8px;
  margin-bottom: 16px;
}

.event-card-day {
  font-size: 32px;
  font-weight: 700;
  line-height: 1;
}

.event-card-month {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-muted);
}
```

## Badges

### Difficulty Badges
```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.badge-easy {
  background: rgba(34, 197, 94, 0.1);
  color: #15803d;
}

.badge-moderate {
  background: rgba(245, 158, 11, 0.1);
  color: #c2410c;
}

.badge-hard {
  background: rgba(239, 68, 68, 0.1);
  color: #b91c1c;
}

.badge-extreme {
  background: rgba(0, 0, 0, 0.1);
  color: var(--color-foreground);
}
```

### Status Badges
```css
.badge-success {
  background: rgba(34, 197, 94, 0.1);
  color: #15803d;
}

.badge-warning {
  background: rgba(245, 158, 11, 0.1);
  color: #c2410c;
}

.badge-error {
  background: rgba(239, 68, 68, 0.1);
  color: #b91c1c;
}

.badge-info {
  background: rgba(59, 130, 246, 0.1);
  color: #1e40af;
}
```

## Form Elements

### Input
```css
.input {
  width: 100%;
  padding: 12px 16px;
  
  font-family: var(--font-primary);
  font-size: 16px;
  line-height: 1.5;
  
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  
  transition: all 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 210, 29, 0.1);
}

.input:disabled {
  background: var(--color-background-secondary);
  cursor: not-allowed;
}

.input.error {
  border-color: var(--color-error);
}

.input.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}
```

### Input with Icon
```html
<div class="input-group">
  <svg class="input-icon"><!-- icon --></svg>
  <input type="text" class="input input-with-icon" placeholder="Buscar rutas...">
</div>
```

```css
.input-group {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: var(--color-muted);
  pointer-events: none;
}

.input-with-icon {
  padding-left: 48px;
}
```

### Select
```css
.select {
  width: 100%;
  padding: 12px 40px 12px 16px;
  
  font-family: var(--font-primary);
  font-size: 16px;
  line-height: 1.5;
  
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  
  appearance: none;
  background-image: url("data:image/svg+xml,..."); /* chevron down icon */
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 16px;
  
  cursor: pointer;
  transition: all 0.2s ease;
}

.select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 210, 29, 0.1);
}
```

### Checkbox
```css
.checkbox-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.checkbox:checked {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.checkbox-label {
  font-size: 14px;
  cursor: pointer;
}
```

### Toggle Switch
```css
.toggle {
  position: relative;
  width: 48px;
  height: 24px;
  background: var(--color-border);
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.toggle:checked {
  background: var(--color-primary);
}

.toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background: var(--color-background);
  border-radius: 50%;
  transition: transform 0.3s ease;
}

.toggle:checked::after {
  transform: translateX(24px);
}
```

## Alerts

```css
.alert {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid;
}

.alert-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.alert-content {
  flex: 1;
}

.alert-title {
  font-weight: 600;
  margin-bottom: 4px;
}

.alert-description {
  font-size: 14px;
}

.alert-success {
  background: rgba(34, 197, 94, 0.1);
  border-left-color: var(--color-success);
}

.alert-warning {
  background: rgba(245, 158, 11, 0.1);
  border-left-color: var(--color-warning);
}

.alert-error {
  background: rgba(239, 68, 68, 0.1);
  border-left-color: var(--color-error);
}

.alert-info {
  background: rgba(59, 130, 246, 0.1);
  border-left-color: var(--color-info);
}
```

## Modals

```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: var(--z-modal-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal {
  position: relative;
  background: var(--color-background);
  border-radius: 16px;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2);
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  z-index: var(--z-modal);
}

.modal-header {
  padding: 24px 24px 16px;
  border-bottom: 1px solid var(--color-border);
}

.modal-title {
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.2s;
}

.modal-close:hover {
  background: var(--color-background-secondary);
}

.modal-body {
  padding: 24px;
}

.modal-footer {
  padding: 16px 24px 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
```

## Dropdowns

```css
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-trigger {
  /* Botón o elemento que dispara el dropdown */
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 200px;
  
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition: all 0.2s ease;
  
  z-index: var(--z-dropdown);
}

.dropdown.open .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  font-size: 14px;
  color: var(--color-foreground);
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s;
}

.dropdown-item:hover {
  background: var(--color-background-secondary);
}

.dropdown-divider {
  height: 1px;
  background: var(--color-border);
  margin: 4px 0;
}
```

## Tooltips

```css
.tooltip {
  position: relative;
  display: inline-block;
}

.tooltip-content {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  
  padding: 8px 12px;
  background: var(--color-foreground);
  color: var(--color-background);
  font-size: 14px;
  border-radius: 6px;
  white-space: nowrap;
  
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
  
  z-index: var(--z-tooltip);
}

.tooltip-content::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 6px solid transparent;
  border-top-color: var(--color-foreground);
}

.tooltip:hover .tooltip-content {
  opacity: 1;
  visibility: visible;
}
```

## Progress Indicators

### Progress Bar
```css
.progress {
  width: 100%;
  height: 8px;
  background: var(--color-background-secondary);
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: var(--color-primary);
  border-radius: 4px;
  transition: width 0.3s ease;
}

/* Con label */
.progress-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.progress-label-text {
  color: var(--color-muted);
}

.progress-label-value {
  font-weight: 600;
  color: var(--color-foreground);
}
```

### Spinner
```css
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.spinner-sm { width: 24px; height: 24px; border-width: 3px; }
.spinner-lg { width: 56px; height: 56px; border-width: 5px; }
```

## Tabs

```css
.tabs {
  border-bottom: 1px solid var(--color-border);
}

.tabs-list {
  display: flex;
  gap: 32px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.tabs-trigger {
  position: relative;
  padding: 16px 0;
  font-size: 16px;
  font-weight: 500;
  color: var(--color-muted);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}

.tabs-trigger:hover {
  color: var(--color-foreground);
}

.tabs-trigger.active {
  color: var(--color-foreground);
}

.tabs-trigger.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--color-primary);
}

.tabs-content {
  padding: 24px 0;
}
```

## Accordion

```css
.accordion {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
}

.accordion-item {
  border-bottom: 1px solid var(--color-border);
}

.accordion-item:last-child {
  border-bottom: none;
}

.accordion-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  
  font-size: 16px;
  font-weight: 600;
  text-align: left;
  
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
}

.accordion-trigger:hover {
  background: var(--color-background-secondary);
}

.accordion-icon {
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;
}

.accordion-trigger.active .accordion-icon {
  transform: rotate(180deg);
}

.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.accordion-content.open {
  max-height: 500px; /* Ajustar según contenido */
}

.accordion-content-inner {
  padding: 0 20px 16px;
  font-size: 14px;
  color: var(--color-muted);
  line-height: 1.6;
}
```

## Pagination

```css
.pagination {
  display: flex;
  gap: 8px;
  align-items: center;
}

.pagination-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  
  font-size: 14px;
  font-weight: 500;
  
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.pagination-btn:hover {
  background: var(--color-background-secondary);
  border-color: var(--color-foreground);
}

.pagination-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-foreground);
  font-weight: 600;
}

.pagination-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

## Avatar

```css
.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
  background: var(--color-primary-subtle);
  color: var(--color-foreground);
  font-weight: 600;
}

.avatar-sm {
  width: 32px;
  height: 32px;
  font-size: 14px;
}

.avatar-md {
  width: 48px;
  height: 48px;
  font-size: 18px;
}

.avatar-lg {
  width: 64px;
  height: 64px;
  font-size: 24px;
}

.avatar-xl {
  width: 96px;
  height: 96px;
  font-size: 36px;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

## Skeleton Loaders

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-background-secondary) 0%,
    var(--color-border) 50%,
    var(--color-background-secondary) 100%
  );
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s ease-in-out infinite;
  border-radius: 4px;
}

@keyframes skeleton-loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.skeleton-text {
  height: 16px;
  margin-bottom: 8px;
}

.skeleton-title {
  height: 24px;
  width: 60%;
  margin-bottom: 12px;
}

.skeleton-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.skeleton-card {
  height: 200px;
  border-radius: 12px;
}
```

## Empty States

```css
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 24px;
  text-align: center;
}

.empty-state-icon {
  width: 64px;
  height: 64px;
  color: var(--color-muted);
  margin-bottom: 16px;
}

.empty-state-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.empty-state-description {
  font-size: 14px;
  color: var(--color-muted);
  max-width: 400px;
  margin-bottom: 24px;
}

.empty-state-action {
  /* Botón de acción */
}
```

## Stats Display

```css
.stat-card {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
}

.stat-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-foreground);
}

.stat-unit {
  font-size: 16px;
  font-weight: 500;
  color: var(--color-muted);
  margin-left: 4px;
}

.stat-change {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  font-size: 14px;
  font-weight: 600;
}

.stat-change.positive {
  color: var(--color-success);
}

.stat-change.negative {
  color: var(--color-error);
}
```

## Componentes Específicos de Ranndoner

### Difficulty Indicator
```css
.difficulty-indicator {
  display: flex;
  gap: 4px;
}

.difficulty-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-border);
}

.difficulty-dot.filled {
  background: var(--color-foreground);
}

/* 5 dots, llenar según dificultad */
.difficulty-easy .difficulty-dot:nth-child(-n+1) { background: #22c55e; }
.difficulty-moderate .difficulty-dot:nth-child(-n+2) { background: #f59e0b; }
.difficulty-moderate .difficulty-dot:nth-child(n+3) { background: #f59e0b; opacity: 0.3; }
.difficulty-hard .difficulty-dot:nth-child(-n+4) { background: #ef4444; }
.difficulty-extreme .difficulty-dot { background: #000000; }
```

### Elevation Profile
```css
.elevation-profile {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
}

.elevation-chart {
  height: 200px;
  margin-bottom: 16px;
}

.elevation-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
}

.elevation-stat {
  text-align: center;
}

.elevation-stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-foreground);
}

.elevation-stat-label {
  font-size: 12px;
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
```

### Route Rating
```css
.route-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.route-rating-stars {
  display: flex;
  gap: 2px;
}

.route-rating-star {
  width: 16px;
  height: 16px;
  color: var(--color-primary);
}

.route-rating-star.empty {
  color: var(--color-border);
}

.route-rating-count {
  font-size: 14px;
  color: var(--color-muted);
}
```

## Reglas de Uso

### ✅ Hacer
- Mantén consistencia en tamaños y espaciados
- Usa estados claros (hover, active, disabled)
- Proporciona feedback visual inmediato
- Considera estados de carga y vacío
- Asegura accesibilidad con ARIA labels

### ❌ Evitar
- Componentes sin estados hover/focus
- Animaciones excesivas o distractoras
- Botones sin indicación de acción
- Formularios sin validación visual
- Componentes sin versión responsive

## Accesibilidad

- **Contraste**: Mínimo 4.5:1 para texto
- **Focus visible**: Siempre visible y claro
- **ARIA labels**: Para iconos y elementos interactivos
- **Keyboard navigation**: Todos los elementos accesibles
- **Screen readers**: Contenido semántico y descriptivo