# 🎨 Nuevos Design Tokens - Resumen

Se han agregado **10 nuevos tipos de tokens** al design system, expandiendo significativamente las capacidades de personalización y consistencia.

---

## ✅ Tokens Agregados

### 1. **Motion/Animation Tokens** (`motion.json`)
Define duraciones y funciones de easing para transiciones y animaciones.

**Variables CSS generadas:**
```css
/* Duraciones */
--sd-motion-duration-instant: 0.00s
--sd-motion-duration-fast: 0.10s
--sd-motion-duration-normal: 0.20s
--sd-motion-duration-moderate: 0.30s
--sd-motion-duration-slow: 0.40s
--sd-motion-duration-slower: 0.60s
--sd-motion-duration-slowest: 1.00s

/* Easing functions */
--sd-motion-easing-linear: linear
--sd-motion-easing-ease: ease
--sd-motion-easing-ease-in: cubic-bezier(0.4, 0, 1, 1)
--sd-motion-easing-ease-out: cubic-bezier(0, 0, 0.2, 1)
--sd-motion-easing-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
--sd-motion-easing-spring: cubic-bezier(0.68, -0.55, 0.265, 1.55)
--sd-motion-easing-bounce: cubic-bezier(0.68, -0.6, 0.32, 1.6)
--sd-motion-easing-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94)
```

**Uso:**
```css
.button {
  transition: all var(--sd-motion-duration-fast) var(--sd-motion-easing-ease-out);
}
```

---

### 2. **Z-Index Tokens** (`z-index.json`)
Gestiona las capas de apilamiento de forma consistente.

**Variables CSS generadas:**
```css
--sd-z-index-base: 0
--sd-z-index-dropdown: 1000
--sd-z-index-sticky: 1100
--sd-z-index-fixed: 1200
--sd-z-index-modal-backdrop: 1300
--sd-z-index-modal: 1400
--sd-z-index-popover: 1500
--sd-z-index-tooltip: 1600
--sd-z-index-notification: 1700
--sd-z-index-max: 9999
```

**Uso:**
```css
.modal {
  z-index: var(--sd-z-index-modal);
}
```

---

### 3. **Opacity Tokens** (`opacity.json`)
Niveles de transparencia predefinidos para estados y efectos.

**Variables CSS generadas:**
```css
--sd-opacity-0: 0
--sd-opacity-10: 0.1
--sd-opacity-20: 0.2
/* ... hasta 100 */
--sd-opacity-disabled: 0.4
--sd-opacity-hover: 0.8
--sd-opacity-active: 0.9
--sd-opacity-overlay: 0.6
```

**Uso:**
```css
.button:disabled {
  opacity: var(--sd-opacity-disabled);
}
```

---

### 4. **Breakpoints Tokens** (`breakpoints.json`)
Puntos de quiebre para diseño responsive.

**Variables CSS generadas:**
```css
--sd-breakpoint-xs: 320px
--sd-breakpoint-sm: 640px
--sd-breakpoint-md: 768px
--sd-breakpoint-lg: 1024px
--sd-breakpoint-xl: 1280px
--sd-breakpoint-2xl: 1536px
--sd-breakpoint-3xl: 1920px
```

**Uso:**
```css
@media (min-width: var(--sd-breakpoint-md)) {
  .container {
    max-width: 768px;
  }
}
```

---

### 5. **Size Tokens** (`size.json`)
Tamaños predefinidos para iconos, avatares, botones, inputs y containers.

**Variables CSS generadas:**
```css
/* Icons */
--sd-size-icon-xs: 12px
--sd-size-icon-sm: 16px
--sd-size-icon-md: 24px
--sd-size-icon-lg: 32px
--sd-size-icon-xl: 48px

/* Avatars */
--sd-size-avatar-xs: 24px
--sd-size-avatar-sm: 32px
--sd-size-avatar-md: 40px
--sd-size-avatar-lg: 48px
--sd-size-avatar-xl: 64px
--sd-size-avatar-2xl: 96px
--sd-size-avatar-3xl: 128px

/* Buttons */
--sd-size-button-height-sm: 32px
--sd-size-button-height-md: 40px
--sd-size-button-height-lg: 48px

/* Containers */
--sd-size-container-sm: 640px
--sd-size-container-md: 768px
--sd-size-container-lg: 1024px
--sd-size-container-xl: 1280px
```

**Uso:**
```css
.icon {
  width: var(--sd-size-icon-md);
  height: var(--sd-size-icon-md);
}
```

---

### 6. **Gradient Tokens** (`gradients.json`)
Gradientes reutilizables para backgrounds y efectos.

**Variables CSS generadas:**
```css
--sd-gradient-primary: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)
--sd-gradient-success: linear-gradient(135deg, #4ade80 0%, #16a34a 100%)
--sd-gradient-danger: linear-gradient(135deg, #f87171 0%, #dc2626 100%)
--sd-gradient-shimmer: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%)
--sd-gradient-rainbow: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)
--sd-gradient-sunset: linear-gradient(135deg, #fa709a 0%, #fee140 100%)
--sd-gradient-ocean: linear-gradient(135deg, #2e3192 0%, #1bffff 100%)
--sd-gradient-radial-glow: radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, transparent 70%)
```

**Uso:**
```css
.hero {
  background: var(--sd-gradient-primary);
}
```

---

### 7. **Blur Tokens** (`blur.json`)
Efectos de desenfoque para glass morphism y overlays.

**Variables CSS generadas:**
```css
--sd-blur-none: 0
--sd-blur-sm: 4px
--sd-blur-md: 8px
--sd-blur-lg: 16px
--sd-blur-xl: 24px
--sd-blur-2xl: 40px
--sd-blur-3xl: 64px
--sd-blur-glass: 12px
--sd-blur-backdrop: 8px
```

**Uso:**
```css
.glass-card {
  backdrop-filter: blur(var(--sd-blur-glass));
}
```

---

### 8. **Aspect Ratio Tokens** (`aspect-ratio.json`)
Proporciones predefinidas para contenido multimedia.

**Variables CSS generadas:**
```css
--sd-aspect-ratio-square: 1 / 1
--sd-aspect-ratio-video: 16 / 9
--sd-aspect-ratio-video-vertical: 9 / 16
--sd-aspect-ratio-photo: 4 / 3
--sd-aspect-ratio-portrait: 3 / 4
--sd-aspect-ratio-ultrawide: 21 / 9
--sd-aspect-ratio-cinematic: 2.39 / 1
--sd-aspect-ratio-golden: 1.618 / 1
```

**Uso:**
```css
.video-container {
  aspect-ratio: var(--sd-aspect-ratio-video);
}
```

---

### 9. **Grid Tokens** (`grid.json`)
Configuración de sistemas de grid.

**Variables CSS generadas:**
```css
/* Columns */
--sd-grid-columns-1: 1
--sd-grid-columns-2: 2
--sd-grid-columns-3: 3
--sd-grid-columns-4: 4
--sd-grid-columns-6: 6
--sd-grid-columns-12: 12

/* Gap */
--sd-grid-gap-xs: 4px
--sd-grid-gap-sm: 8px
--sd-grid-gap-md: 16px
--sd-grid-gap-lg: 24px
--sd-grid-gap-xl: 32px
```

**Uso:**
```css
.grid {
  display: grid;
  grid-template-columns: repeat(var(--sd-grid-columns-12), 1fr);
  gap: var(--sd-grid-gap-md);
}
```

---

### 10. **Focus Tokens** (`focus.json`)
Estilos de focus para accesibilidad.

**Variables CSS generadas:**
```css
/* Focus Ring */
--sd-focus-ring-width: 2px
--sd-focus-ring-offset: 2px
--sd-focus-ring-color: #3b82f6
--sd-focus-ring-style: solid
--sd-focus-ring-opacity: 0.5

/* Focus Outline */
--sd-focus-outline-width: 2px
--sd-focus-outline-color: #3b82f6
--sd-focus-outline-style: solid
--sd-focus-outline-offset: 2px

/* Focus Indicators */
--sd-focus-indicator-primary: #3b82f6
--sd-focus-indicator-error: #ef4444
--sd-focus-indicator-success: #22c55e
```

**Uso:**
```css
.button:focus-visible {
  outline: var(--sd-focus-outline-width) var(--sd-focus-outline-style) var(--sd-focus-outline-color);
  outline-offset: var(--sd-focus-outline-offset);
}
```

---

## 📊 Resumen de Tokens

| Categoría | Archivo | Tokens | Descripción |
|-----------|---------|--------|-------------|
| **Motion** | `motion.json` | 15 | Duraciones y easing functions |
| **Z-Index** | `z-index.json` | 10 | Capas de apilamiento |
| **Opacity** | `opacity.json` | 17 | Niveles de transparencia |
| **Breakpoints** | `breakpoints.json` | 7 | Puntos de quiebre responsive |
| **Size** | `size.json` | 27 | Tamaños de componentes |
| **Gradient** | `gradients.json` | 12 | Gradientes predefinidos |
| **Blur** | `blur.json` | 9 | Efectos de desenfoque |
| **Aspect Ratio** | `aspect-ratio.json` | 10 | Proporciones de contenido |
| **Grid** | `grid.json` | 20 | Sistema de grid |
| **Focus** | `focus.json` | 11 | Estilos de accesibilidad |
| **TOTAL** | | **138** | Nuevos tokens |

---

## 🔄 Tokens Semánticos Actualizados

El archivo `semantic.json` ha sido expandido para incluir referencias a los nuevos tokens:

```json
{
  "transition": {
    "fast": "0.10s cubic-bezier(0, 0, 0.2, 1)",
    "normal": "0.20s cubic-bezier(0, 0, 0.2, 1)"
  },
  "layer": {
    "modal": "1400",
    "tooltip": "1600"
  },
  "state": {
    "opacity": {
      "disabled": "0.4",
      "hover": "0.8"
    }
  },
  "component": {
    "button": {
      "height": { "sm": "32px", "md": "40px", "lg": "48px" }
    },
    "icon": { "sm": "16px", "md": "24px", "lg": "32px" }
  },
  "effect": {
    "blur": { "light": "4px", "glass": "12px" },
    "gradient": { "primary": "linear-gradient(...)" }
  },
  "accessibility": {
    "focus-ring": {
      "width": "2px",
      "color": "#3b82f6"
    }
  }
}
```

---

## 📁 Estructura de Archivos

```
packages/tokens/src/tokens/
├── colors.json           ✅ (existente)
├── typography.json       ✅ (existente)
├── spacing.json          ✅ (existente)
├── shadows.json          ✅ (existente)
├── borders.json          ✅ (existente)
├── motion.json           🆕
├── z-index.json          🆕
├── opacity.json          🆕
├── breakpoints.json      🆕
├── size.json             🆕
├── gradients.json        🆕
├── blur.json             🆕
├── aspect-ratio.json     🆕
├── grid.json             🆕
├── focus.json            🆕
└── semantic.json         ♻️ (actualizado)
```

---

## 🚀 Cómo Usar

### 1. Build de Tokens
```bash
cd packages/tokens
pnpm build
```

### 2. Importar en tu aplicación

**CSS:**
```css
@import '@sd/tokens/css';

.my-element {
  transition: all var(--sd-motion-duration-fast) var(--sd-motion-easing-ease-out);
  z-index: var(--sd-z-index-modal);
  opacity: var(--sd-opacity-90);
}
```

**JavaScript/TypeScript:**
```ts
import tokens from '@sd/tokens/json';

console.log(tokens.motion.duration.fast); // "0.10s"
console.log(tokens.zIndex.modal); // "1400"
```

**React/Vue/Svelte:**
```tsx
import '@sd/tokens/css';

const Button = () => (
  <button style={{
    height: 'var(--sd-size-button-height-md)',
    transition: 'var(--sd-motion-duration-fast) var(--sd-motion-easing-ease-out)'
  }}>
    Click me
  </button>
);
```

---

## 💡 Beneficios

1. **Consistencia** - Valores estandarizados en todo el sistema
2. **Mantenibilidad** - Cambios centralizados
3. **Accesibilidad** - Focus states predefinidos
4. **Performance** - Duraciones de animación optimizadas
5. **Responsive** - Breakpoints consistentes
6. **DX** - Mejor experiencia de desarrollo con tokens semánticos

---

## 📚 Próximos Pasos

1. **Documentación**: Agregar páginas en Astro para cada tipo de token
2. **Editor Visual**: Crear editores para motion, gradients, etc.
3. **Ejemplos**: Crear ejemplos de uso en la documentación
4. **Testing**: Agregar tests para validar tokens
5. **Temas**: Crear temas predefinidos usando todos los tokens

---

**Total de tokens en el sistema:** ~200+ variables CSS  
**Fecha de creación:** 2025-10-22  
**Compilación:** ✅ Exitosa  
