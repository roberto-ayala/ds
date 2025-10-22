# Design System Foundation

Un design system framework-agnostic, modular y extensible, diseñado para ser la base de sistemas de diseño personalizados para diferentes marcas y clientes.

## 🎯 Características

- **Framework Agnostic**: Componentes base en Web Components, con wrappers para React, Vue, y Svelte
- **Token-Based**: Sistema robusto de design tokens para personalización completa
- **Type-Safe**: TypeScript en toda la codebase
- **Accessible**: WCAG 2.1 AA compliance por defecto
- **Themeable**: Sistema de temas flexible y extensible
- **Performance**: Optimizado para bundle size y runtime performance

## 📦 Packages

```
@sd/tokens         # Design tokens (colores, tipografía, espaciado, etc)
@sd/core          # Web Components base
@sd/react         # React bindings
@sd/vue           # Vue bindings
@sd/svelte        # Svelte bindings
@sd/utils         # Utilidades compartidas
```

## 🚀 Quick Start

### Instalación

```bash
# Para React
pnpm add @sd/tokens @sd/react

# Para Vue
pnpm add @sd/tokens @sd/vue

# Para Svelte
pnpm add @sd/tokens @sd/svelte

# Web Components nativos
pnpm add @sd/tokens @sd/core
```

### Uso Básico

#### React
```jsx
import { Button } from '@sd/react';
import '@sd/tokens/css';

function App() {
  return <Button variant="primary">Click me</Button>;
}
```

#### Vue
```vue
<template>
  <sd-button variant="primary">Click me</sd-button>
</template>

<script setup>
import { Button } from '@sd/vue';
import '@sd/tokens/css';
</script>
```

#### Web Components
```html
<script type="module">
  import '@sd/core';
  import '@sd/tokens/css';
</script>

<sd-button variant="primary">Click me</sd-button>
```

## 🏗️ Estructura del Proyecto

```
sd/
├── packages/
│   ├── tokens/              # Design tokens
│   ├── core/                # Web Components base
│   ├── react/               # React wrappers
│   ├── vue/                 # Vue wrappers
│   ├── svelte/              # Svelte wrappers
│   └── utils/               # Utilidades compartidas
├── docs/                    # Documentación (Astro)
├── examples/                # Ejemplos de implementación
└── scripts/                 # Scripts de build
```

## 🎨 Personalización

Crea tu propio tema extendiendo los tokens base:

```typescript
import { createTheme } from '@sd/tokens';

const myTheme = createTheme({
  name: 'my-brand',
  tokens: {
    colors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
    },
    typography: {
      fontFamily: {
        sans: 'Inter, sans-serif',
      },
    },
  },
});
```

## 📚 Documentación

La documentación completa está disponible en: (URL pendiente)

- [Guía de inicio](./docs/getting-started.md)
- [Arquitectura](./ARCHITECTURE.md)
- [Design Tokens](./docs/tokens.md)
- [Componentes](./docs/components.md)
- [Personalización](./docs/customization.md)

## 🛠️ Desarrollo

### Prerequisitos

- Node.js 18+
- pnpm 8+

### Setup

```bash
# Instalar dependencias
pnpm install

# Desarrollo (todos los packages)
pnpm dev

# Build
pnpm build

# Tests
pnpm test

# Lint
pnpm lint
```

### Monorepo Commands

```bash
# Trabajar en un package específico
pnpm --filter @sd/core dev

# Build todos los packages excepto docs
pnpm build --filter=!docs

# Test un package específico
pnpm --filter @sd/core test
```

## 🗺️ Roadmap

Ver [NEXT_STEPS.md](./NEXT_STEPS.md) para el plan detallado de implementación.

### Fase Actual: Fundación (MVP)
- [x] Arquitectura definida
- [ ] Setup del monorepo
- [ ] Sistema de tokens
- [ ] Componentes base (Button, Input, Card, Badge)
- [ ] Documentación con Astro

### Próximas Fases
- Framework adapters (React, Vue, Svelte)
- Componentes avanzados (Modal, Dropdown, Tabs)
- Theme builder CLI
- Visual testing
- Publishing a npm

## 🤝 Contribuir

Contribuciones son bienvenidas! Por favor lee [CONTRIBUTING.md](./CONTRIBUTING.md) para detalles.

## 📄 Licencia

MIT License - ver [LICENSE](./LICENSE) para detalles.

## 🙏 Inspiración

Este proyecto está inspirado en:
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components
- [Adobe Spectrum](https://spectrum.adobe.com/) - Token system architecture
- [Chakra UI](https://chakra-ui.com/) - Developer experience
- [Shoelace](https://shoelace.style/) - Web Components approach
