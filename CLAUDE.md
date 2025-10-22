# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Este es un **design system framework-agnostic** construido con una arquitectura de monorepo. El proyecto está diseñado para ser la base de sistemas de diseño personalizados para diferentes marcas y clientes.

**Tecnologías principales:**
- **Web Components** (Lit) para componentes base
- **Design Tokens** (Style Dictionary) para personalización
- **Monorepo** (pnpm workspaces + Turborepo)
- **Astro** para documentación multi-framework
- **TypeScript** en toda la codebase

## Development Commands

```bash
# Instalar todas las dependencias
pnpm install

# Desarrollo (todos los packages)
pnpm dev

# Desarrollo de un package específico
pnpm --filter @sd/core dev
pnpm --filter @sd/tokens dev
pnpm --filter docs dev

# Build todos los packages
pnpm build

# Build excluyendo docs
pnpm build --filter=!docs

# Tests
pnpm test

# Test de un package específico
pnpm --filter @sd/core test

# Lint
pnpm lint

# Format código
pnpm format
```

## Architecture

### Monorepo Structure

```
sd/
├── packages/
│   ├── tokens/       # Design tokens (CSS vars, JSON, SCSS)
│   ├── core/         # Web Components (Lit)
│   ├── react/        # React wrappers
│   ├── vue/          # Vue wrappers
│   ├── svelte/       # Svelte wrappers
│   └── utils/        # Shared utilities
├── docs/            # Astro documentation site
├── examples/        # Implementation examples
└── scripts/         # Build scripts
```

### Package Dependencies

```
@sd/tokens (base)
    ↓
@sd/core (Web Components)
    ↓
@sd/react | @sd/vue | @sd/svelte (Framework wrappers)
```

**Regla importante:** Los cambios en `@sd/tokens` o `@sd/core` requieren rebuild de todos los packages dependientes.

### Design Tokens System

Los tokens tienen 3 capas:

1. **Primitive Tokens** (`packages/tokens/src/tokens/*.json`)
   - Valores base: colores, espaciado, tipografía, motion, etc.
   - Ejemplo: `color.blue.500`, `spacing.4`, `motion.duration.fast`

2. **Semantic Tokens** (`packages/tokens/src/tokens/semantic.json`)
   - Referencias a primitives con significado
   - Ejemplo: `color.primary` → `{color.blue.500}`

3. **Component Tokens** (dentro de cada componente)
   - Tokens específicos de componentes
   - Ejemplo: `button.bg` → `{color.primary}`

**Tipos de Tokens Disponibles:**
- ✅ **colors** - Paletas de colores (gray, blue, red, green, yellow, etc.)
- ✅ **typography** - Font families, sizes, weights, line-heights
- ✅ **spacing** - Sistema de espaciado (4px base scale)
- ✅ **shadows** - Sombras (sm, md, lg, xl, etc.)
- ✅ **borders** - Radios y anchos de bordes
- ✅ **motion** - Duraciones y easing functions para animaciones
- ✅ **z-index** - Capas de apilamiento (dropdown, modal, tooltip, etc.)
- ✅ **opacity** - Niveles de transparencia (disabled, hover, overlay, etc.)
- ✅ **breakpoints** - Puntos de quiebre responsive (xs, sm, md, lg, xl, 2xl, 3xl)
- ✅ **size** - Tamaños de iconos, avatares, botones, inputs, containers
- ✅ **gradients** - Gradientes predefinidos (primary, success, sunset, ocean, etc.)
- ✅ **blur** - Efectos de desenfoque (glass morphism, backdrop blur)
- ✅ **aspect-ratio** - Proporciones de contenido (video, photo, square, etc.)
- ✅ **grid** - Sistema de grid (columns, gap, rows)
- ✅ **focus** - Estilos de focus para accesibilidad

**Total:** ~200+ design tokens

**Build Pipeline:**
- JSON → Style Dictionary → CSS vars + SCSS vars + JS exports
- Output: `dist/tokens.css`, `dist/tokens.scss`, `dist/tokens.js`

**🎨 Edición Visual de Colores:**
```bash
# Editor web integrado en la documentación
pnpm --filter docs dev
# Visita http://localhost:4322/tools/color-editor

# Características:
# - Color pickers nativos del navegador
# - Visualización completa de todos los colores
# - Exportación directa a JSON
# - Carga desde colors.json
```

### Components Architecture

Cada componente en `@sd/core` sigue esta estructura:

```
ComponentName/
├── ComponentName.ts         # Web Component (Lit)
├── ComponentName.types.ts   # TypeScript types
├── ComponentName.test.ts    # Tests (Vitest)
└── index.ts                # Exports
```

**Patrón de componente:**
- Custom Elements API (`@customElement` decorator)
- Shadow DOM para encapsulación
- Props con `@property` decorator
- Eventos custom (`sd-*` prefix)
- CSS con design tokens (`var(--sd-*)`)

**Ejemplo:**
```typescript
@customElement('sd-button')
export class Button extends LitElement {
  @property() variant: ButtonVariant = 'primary';
  
  static styles = css`
    button {
      background: var(--sd-color-primary);
    }
  `;
}
```

### Framework Adapters

Los packages `@sd/react`, `@sd/vue`, `@sd/svelte` son wrappers idiomáticos sobre `@sd/core`.

**React:** Usa `@lit/react` para crear React components desde Web Components
**Vue:** Componentes Vue que wrappean los Web Components
**Svelte:** Componentes Svelte que wrappean los Web Components

## Key Patterns

### Adding a New Component

1. Crear estructura en `packages/core/src/components/NewComponent/`
2. Definir types en `NewComponent.types.ts`
3. Implementar en `NewComponent.ts` con Lit
4. Exportar en `packages/core/src/index.ts`
5. Crear tests en `NewComponent.test.ts`
6. Documentar en `docs/src/pages/components/new-component.astro`

### Adding New Tokens

1. Editar JSON en `packages/tokens/src/tokens/`
2. Run `pnpm --filter @sd/tokens build`
3. Verificar output en `packages/tokens/dist/`
4. Usar en componentes con `var(--sd-*)`

### Creating a Custom Theme

```typescript
import { createTheme, applyTheme } from '@sd/tokens';

const myTheme = createTheme({
  name: 'my-brand',
  tokens: {
    colors: {
      primary: '#FF6B6B',
    }
  }
});

applyTheme(myTheme);
```

### Working with Docs (Astro)

- Las páginas en `docs/src/pages/` son Astro components
- Puedes usar React, Vue, Svelte en la misma página con Islands
- Los ejemplos interactivos usan `client:load` directive
- CSS global en `docs/public/styles/global.css`

## Build System

### Turborepo Pipeline

```json
{
  "build": {
    "dependsOn": ["^build"],  // Build dependencies primero
    "outputs": ["dist/**"]
  }
}
```

**Orden de build:**
1. `@sd/tokens`
2. `@sd/utils`
3. `@sd/core`
4. `@sd/react`, `@sd/vue`, `@sd/svelte` (paralelo)
5. `docs`

### Vite Configuration

`@sd/core` y framework adapters usan Vite:
- Mode: Library
- Format: ESM
- External: `lit`, `@sd/tokens`

### Style Dictionary

Config en `packages/tokens/config.js`:
- Input: `src/tokens/**/*.json`
- Output: CSS, SCSS, JS, JSON
- Transform: Referencias (`{color.blue.500}`)

## Testing

- **Framework:** Vitest
- **Location:** `*.test.ts` junto a cada componente
- **Run:** `pnpm test` o `pnpm --filter @sd/core test`

## Common Issues

### "Cannot find module @sd/tokens"
- Asegúrate de haber corrido `pnpm install` en la raíz
- Build tokens primero: `pnpm --filter @sd/tokens build`

### Cambios en tokens no se reflejan
- Rebuild tokens: `pnpm --filter @sd/tokens build`
- Rebuild componentes: `pnpm --filter @sd/core build`

### Astro no encuentra los Web Components
- Asegúrate de importar `@sd/core` en el componente Astro
- Usa `client:load` para componentes interactivos

## Publishing (Futuro)

Packages publicables:
- `@sd/tokens`
- `@sd/core`
- `@sd/react`
- `@sd/vue`
- `@sd/svelte`
- `@sd/utils`

El monorepo usa:
- **Changesets** para versioning
- **GitHub Actions** para CI/CD (pendiente)
- **npm** para publishing (pendiente)

## Resources

- Documentación: Ver `ARCHITECTURE.md` y `NEXT_STEPS.md`
- Lit docs: https://lit.dev
- Style Dictionary: https://amzn.github.io/style-dictionary
- Astro docs: https://docs.astro.build
