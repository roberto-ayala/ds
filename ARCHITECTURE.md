# Arquitectura del Design System

## Visión General

Este es un design system **framework-agnostic** diseñado para ser la base de sistemas de diseño personalizados para diferentes marcas y clientes.

## Principios Fundamentales

1. **Framework Agnostic**: Los componentes base usan Web Components nativos
2. **Token-Based**: Sistema de tokens para personalización total
3. **Composable**: Componentes modulares y reutilizables
4. **Accessible**: ARIA y a11y por defecto
5. **Themeable**: Sistema de temas robusto y extensible
6. **Type-Safe**: TypeScript en toda la codebase

## Arquitectura de Packages (Monorepo)

```
sd/
├── packages/
│   ├── tokens/              # Design tokens (colores, tipografía, espaciado)
│   ├── core/                # Web Components base
│   ├── react/               # Wrapper para React
│   ├── vue/                 # Wrapper para Vue
│   ├── svelte/              # Wrapper para Svelte
│   └── utils/               # Utilidades compartidas
├── docs/                    # Documentación con Astro
├── examples/                # Ejemplos de implementación
└── scripts/                 # Scripts de build y generación
```

### Package: `@sd/tokens`

**Propósito**: Define todos los design tokens del sistema.

**Estructura**:
- `colors.json` - Paleta de colores
- `typography.json` - Escalas tipográficas
- `spacing.json` - Sistema de espaciado
- `shadows.json` - Sombras y elevaciones
- `borders.json` - Radios y bordes
- `motion.json` - Duraciones y easings

**Output**:
- CSS Custom Properties
- JavaScript/TypeScript tokens
- SCSS variables
- JSON para consumo directo

### Package: `@sd/core`

**Propósito**: Componentes base usando Web Components.

**Componentes iniciales**:
- Button
- Input
- Card
- Modal
- Dropdown
- Tabs
- Badge

**Características**:
- Custom Elements API
- Shadow DOM para encapsulación
- Props tipados con TypeScript
- Eventos nativos
- Slots para composición

### Package: `@sd/react`, `@sd/vue`, `@sd/svelte`

**Propósito**: Wrappers idiomáticos para cada framework.

**Características**:
- Integración natural con el framework
- TypeScript support completo
- Tree-shaking optimizado

### Package: `@sd/utils`

**Propósito**: Utilidades compartidas.

**Incluye**:
- Gestión de temas
- Helpers de a11y
- Validadores
- Compositores de clases

## Sistema de Tokens

### Estructura de 3 Capas

1. **Primitive Tokens** (base)
   ```json
   {
     "color": {
       "blue": {
         "50": "#eff6ff",
         "500": "#3b82f6",
         "900": "#1e3a8a"
       }
     }
   }
   ```

2. **Semantic Tokens** (significado)
   ```json
   {
     "color": {
       "primary": "{color.blue.500}",
       "danger": "{color.red.500}"
     }
   }
   ```

3. **Component Tokens** (específicos)
   ```json
   {
     "button": {
       "bg": "{color.primary}",
       "text": "{color.white}"
     }
   }
   ```

## Sistema de Temas

### Configuración Base

```typescript
interface Theme {
  name: string;
  tokens: {
    colors: ColorTokens;
    typography: TypographyTokens;
    spacing: SpacingTokens;
    // ...
  };
  components?: ComponentOverrides;
}
```

### Personalización para Clientes

```typescript
// client-brand.theme.ts
import { createTheme } from '@sd/tokens';

export const clientTheme = createTheme({
  name: 'client-brand',
  tokens: {
    colors: {
      primary: '#FF6B6B',
      // ...
    }
  }
});
```

## Componentes: Anatomía

### Estructura de un Componente

```
Button/
├── Button.ts              # Web Component
├── Button.styles.ts       # Estilos (CSS-in-JS)
├── Button.types.ts        # TypeScript types
├── Button.test.ts         # Tests
└── index.ts              # Exports
```

### Ejemplo: Button Component

```typescript
// Button.ts
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { tokens } from '@sd/tokens';

@customElement('sd-button')
export class Button extends LitElement {
  @property() variant: 'primary' | 'secondary' = 'primary';
  @property({ type: Boolean }) disabled = false;
  
  static styles = css`
    :host {
      --button-bg: var(--sd-color-primary);
      --button-text: var(--sd-color-white);
    }
    button {
      background: var(--button-bg);
      color: var(--button-text);
      padding: var(--sd-spacing-2) var(--sd-spacing-4);
      border-radius: var(--sd-border-radius-md);
    }
  `;
  
  render() {
    return html`
      <button ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `;
  }
}
```

## Build System

### Herramientas

- **Turborepo**: Monorepo management
- **Vite**: Build tool para packages
- **TypeScript**: Type safety
- **Lit**: Web Components framework (ligero)
- **Style Dictionary**: Token transformation
- **Changesets**: Versioning y publishing

### Build Pipeline

1. Tokens → Style Dictionary → CSS/JS/SCSS
2. Core → Vite → ESM/CJS bundles
3. Framework adapters → Vite → Framework-specific bundles
4. Docs → Astro → Static site

## Documentación (Astro)

### Estructura

```
docs/
├── src/
│   ├── pages/
│   │   ├── index.astro           # Home
│   │   ├── tokens/
│   │   │   ├── colors.astro
│   │   │   └── typography.astro
│   │   ├── components/
│   │   │   ├── button.astro
│   │   │   └── input.astro
│   │   └── examples/
│   │       ├── react.astro
│   │       ├── vue.astro
│   │       └── svelte.astro
│   ├── components/
│   │   ├── Demo.astro            # Componente para demos
│   │   └── CodeBlock.astro
│   └── layouts/
│       └── DocsLayout.astro
```

### Ventajas de Astro

- Soporta múltiples frameworks en una misma página
- Excelente performance (island architecture)
- MDX support para documentación
- Static site generation

## Testing Strategy

1. **Unit Tests**: Vitest para lógica de componentes
2. **Visual Tests**: Playwright para regression visual
3. **A11y Tests**: axe-core integrado
4. **E2E Tests**: Playwright para flujos completos

## Publishing Strategy

### NPM Packages

```
@sd/tokens         # Design tokens
@sd/core          # Web Components
@sd/react         # React bindings
@sd/vue           # Vue bindings
@sd/svelte        # Svelte bindings
@sd/utils         # Utilities
```

### Versioning

- Semantic versioning
- Changesets para changelog automático
- GitHub releases automáticas

## Próximos Pasos

Ver [NEXT_STEPS.md](./NEXT_STEPS.md) para el plan de implementación.

## Referencias

- [Radix UI](https://www.radix-ui.com/) - Unstyled components
- [Adobe Spectrum](https://spectrum.adobe.com/) - Token system
- [Lit](https://lit.dev/) - Web Components
- [Style Dictionary](https://amzn.github.io/style-dictionary/) - Token transformation
