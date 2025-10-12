# Implementation Guide

Guía práctica para implementar el Design System de Ranndoner en tu proyecto.

## Setup Inicial

### 1. Instalación de Dependencias

```bash
# Core
npm install react react-dom

# Estilos
npm install tailwindcss postcss autoprefixer
npm install @fontsource/inter @fontsource/manrope @fontsource/jetbrains-mono

# Iconos
npm install lucide-react

# Mapas
npm install mapbox-gl

# Utilidades
npm install clsx classnames
```

### 2. Configuración de Tailwind

```javascript
// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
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
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        display: ['Manrope', ...defaultTheme.fontFamily.sans],
        mono: ['JetBrains Mono', ...defaultTheme.fontFamily.mono],
      },
      spacing: {
        '0': '0',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '32': '8rem',
      },
      screens: {
        'sm': '480px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};
```

### 3. CSS Global

```css
/* src/index.css */
@import '@fontsource/inter/400.css';
@import '@fontsource/inter/500.css';
@import '@fontsource/inter/600.css';
@import '@fontsource/inter/700.css';
@import '@fontsource/manrope/600.css';
@import '@fontsource/manrope/700.css';
@import '@fontsource/manrope/800.css';
@import '@fontsource/jetbrains-mono/400.css';
@import '@fontsource/jetbrains-mono/500.css';

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Colors */
  --color-primary: #ffd21d;
  --color-primary-light: #ffe766;
  --color-primary-dark: #e6bd00;
  --color-primary-subtle: #fff4cc;
  --color-foreground: #000000;
  --color-background: #ffffff;
  --color-background-secondary: #f5f5f5;
  --color-background-tertiary: #fafafa;
  --color-border: #e0e0e0;
  --color-border-strong: #c0c0c0;
  --color-muted: #6b6b6b;
  --color-muted-foreground: #9e9e9e;
  --color-success: #22c55e;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  --color-info: #3b82f6;
  --color-accent: #1d4ed8;
  --color-secondary: #2d2d2d;
  
  /* Z-index */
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

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: var(--color-foreground);
  background: var(--color-background);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3 {
  font-family: 'Manrope', system-ui, sans-serif;
}
```

## Estructura de Carpetas Recomendada

```
src/
├── components/
│   ├── ui/               # Componentes base del DS
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   └── ...
│   ├── layout/           # Componentes de layout
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Container.jsx
│   │   └── ...
│   └── features/         # Componentes específicos
│       ├── RouteCard.jsx
│       ├── RouteMap.jsx
│       ├── ElevationProfile.jsx
│       └── ...
├── styles/
│   ├── index.css
│   └── components/       # Estilos de componentes
├── utils/
│   ├── cn.js            # classnames utility
│   └── ...
├── hooks/
└── lib/
    └── mapbox.js        # Configuración de mapbox
```

## Componentes Base

### Button Component

```jsx
// components/ui/Button.jsx
import { forwardRef } from 'react';
import { cn } from '@/utils/cn';

const buttonVariants = {
  primary: 'bg-primary hover:bg-primary-dark text-foreground',
  secondary: 'bg-secondary hover:bg-foreground text-background',
  outline: 'border-2 border-foreground hover:bg-foreground hover:text-background',
  ghost: 'hover:bg-background-secondary text-foreground',
};

const buttonSizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  ...props
}, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'rounded-lg font-semibold',
        'transition-all duration-200',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
```

### Card Component

```jsx
// components/ui/Card.jsx
import { cn } from '@/utils/cn';

export const Card = ({ children, className, hover = false, ...props }) => {
  return (
    <div
      className={cn(
        'bg-background border border-border rounded-xl p-6',
        'transition-all duration-300',
        hover && 'hover:border-primary hover:shadow-lg hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className, ...props }) => {
  return (
    <div className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children, className, ...props }) => {
  return (
    <h3 className={cn('text-xl font-semibold', className)} {...props}>
      {children}
    </h3>
  );
};

export const CardContent = ({ children, className, ...props }) => {
  return (
    <div className={cn(className)} {...props}>
      {children}
    </div>
  );
};
```

### Input Component

```jsx
// components/ui/Input.jsx
import { forwardRef } from 'react';
import { cn } from '@/utils/cn';

const Input = forwardRef(({
  className,
  type = 'text',
  error,
  icon: Icon,
  ...props
}, ref) => {
  return (
    <div className="relative">
      {Icon && (
        <Icon 
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" 
        />
      )}
      <input
        type={type}
        className={cn(
          'w-full px-4 py-3 rounded-lg',
          'bg-background border border-border',
          'font-sans text-base',
          'transition-all duration-200',
          'focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/10',
          'disabled:bg-background-secondary disabled:cursor-not-allowed',
          error && 'border-error focus:border-error focus:ring-error/10',
          Icon && 'pl-12',
          className
        )}
        ref={ref}
        {...props}
      />
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
```

### Badge Component

```jsx
// components/ui/Badge.jsx
import { cn } from '@/utils/cn';

const badgeVariants = {
  easy: 'bg-success/10 text-success',
  moderate: 'bg-warning/10 text-warning',
  hard: 'bg-error/10 text-error',
  extreme: 'bg-foreground/10 text-foreground',
  default: 'bg-background-secondary text-muted',
};

export const Badge = ({ children, variant = 'default', className, ...props }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-3 py-1',
        'rounded-full text-xs font-semibold uppercase tracking-wide',
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
```

## Utility Functions

### ClassNames Utility

```javascript
// utils/cn.js
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

### Format Utilities

```javascript
// utils/format.js

export const formatDistance = (km) => {
  return `${km.toFixed(1)} km`;
};

export const formatElevation = (meters) => {
  return `${Math.round(meters / 10) * 10} m`;
};

export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
};

export const formatDifficulty = (level) => {
  const levels = {
    1: 'easy',
    2: 'moderate',
    3: 'hard',
    4: 'extreme'
  };
  return levels[level] || 'moderate';
};
```

## Componentes Específicos de Ranndoner

### Route Card

```jsx
// components/features/RouteCard.jsx
import { MapPin, TrendingUp, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatDistance, formatElevation, formatDuration } from '@/utils/format';

export const RouteCard = ({ route, onClick }) => {
  return (
    <Card hover onClick={onClick} className="cursor-pointer">
      {route.image && (
        <div className="aspect-video rounded-lg overflow-hidden mb-4">
          <img 
            src={route.image} 
            alt={route.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <CardContent>
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold">{route.name}</h3>
          <Badge variant={route.difficulty}>{route.difficulty}</Badge>
        </div>
        
        {route.description && (
          <p className="text-sm text-muted mb-4">{route.description}</p>
        )}
        
        <div className="flex gap-5">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-muted" />
            <span className="font-semibold">{formatDistance(route.distance)}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-muted" />
            <span className="font-semibold">{formatElevation(route.elevation)}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-muted" />
            <span className="font-semibold">{formatDuration(route.duration)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
```

## Testing

### Component Testing

```javascript
// components/ui/Button.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from './Button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    await userEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies correct variant classes', () => {
    const { container } = render(<Button variant="secondary">Button</Button>);
    const