# 🎨 Color Editor - Documentación

## Descripción

Editor visual de colores integrado en la documentación de Astro que permite editar los design tokens de color usando color pickers nativos del navegador.

## Ubicación

📍 `docs/src/pages/tools/color-editor.astro`

## Acceso

```bash
# Iniciar servidor de documentación
pnpm --filter docs dev

# Abrir en navegador
# http://localhost:4322/tools/color-editor
```

## Características

- ✅ **Color pickers nativos** del navegador (100% funcionales y clickeables)
- ✅ **Visualización completa** de todos los colores organizados por grupos
- ✅ **Edición en tiempo real** con preview instantáneo
- ✅ **Exportación a JSON** con un click
- ✅ **Carga desde archivo** colors.json
- ✅ **Copiar al portapapeles**
- ✅ **Descarga automática** del archivo JSON
- ✅ **Integrado con design tokens** (usa variables CSS `--sd-*`)
- ✅ **Estadísticas** de colores y grupos
- ✅ **Responsive** - funciona en cualquier dispositivo

## Flujo de Trabajo

### 1. Iniciar el editor

```bash
cd docs
pnpm dev
```

Navega a: `http://localhost:4322/tools/color-editor`

### 2. Cargar colores actuales

1. Click en **"📁 Cargar colors.json"**
2. Selecciona: `packages/tokens/src/tokens/colors.json`
3. Los colores se cargarán en el editor

### 3. Editar colores

- **Opción 1:** Click en cualquier cuadrado de color grande → se abre el color picker nativo
- **Opción 2:** Click en el input de color pequeño → se abre el color picker
- **Opción 3:** Edita el valor hex directamente en el campo de texto

Los cambios se reflejan inmediatamente en:
- La vista previa del color
- El JSON exportado (área de texto inferior)

### 4. Exportar cambios

**Opción A: Descargar archivo**
1. Click en **"⬇️ Descargar colors.json"**
2. El archivo se descarga a tu carpeta de descargas
3. Muévelo a: `packages/tokens/src/tokens/colors.json`

**Opción B: Copiar y pegar**
1. Click en **"📋 Copiar"**
2. Abre `packages/tokens/src/tokens/colors.json`
3. Pega el contenido

### 5. Compilar tokens

```bash
cd packages/tokens
pnpm build
```

O desde la raíz:

```bash
pnpm build
```

## Estructura del Editor

El editor muestra los colores organizados en grupos:

- **Gray** - Escala de grises (50-950)
- **Blue** - Azules (50-950)
- **Red** - Rojos (50-950)
- **Green** - Verdes (50-950)
- **Yellow** - Amarillos (50-950)
- **White, Black, Transparent** - Colores base

Cada color muestra:
- Nombre del color (ej: `blue-500`)
- Vista previa grande (clickeable)
- Color picker nativo
- Campo de texto editable con valor hex

## Integración con el Design System

El editor usa los mismos design tokens que el resto de la documentación:

```css
--sd-color-primary
--sd-color-bg-primary
--sd-color-text-primary
--sd-spacing-*
--sd-border-radius-*
--sd-shadow-*
```

Esto garantiza consistencia visual con el resto del sitio.

## Navegación

El editor está disponible en el sidebar de la documentación:

```
Tools
└── 🎨 Color Editor
```

## Estadísticas

En la parte superior del editor se muestran:
- **Total de colores**: Cantidad de valores de color individuales
- **Total de grupos**: Cantidad de grupos de colores (gray, blue, etc.)

## Formato JSON

El editor trabaja con este formato:

```json
{
  "color": {
    "blue": {
      "500": { "value": "#3b82f6" }
    },
    "white": { "value": "#ffffff" }
  }
}
```

## Casos de Uso

1. **Crear un tema personalizado**
   - Carga colors.json
   - Modifica los colores según tu marca
   - Descarga y reemplaza
   - Compila

2. **Ajustar contrastes**
   - Usa el color picker para ajustar tonos
   - Verifica visualmente en tiempo real
   - Exporta cuando estés satisfecho

3. **Explorar paletas**
   - Experimenta con diferentes combinaciones
   - Usa "🔄 Resetear" para volver al estado original

## Compatibilidad

- ✅ Chrome/Edge - Color picker completo con paletas
- ✅ Firefox - Color picker básico
- ✅ Safari - Color picker nativo
- ✅ Cualquier navegador moderno

## Notas Técnicas

- El editor funciona completamente en el cliente (no requiere backend)
- Los cambios no se guardan automáticamente
- El archivo JSON debe descargarse y reemplazarse manualmente
- El color "transparent" no puede editarse con el picker (solo con texto)

## Troubleshooting

### Los colores no se cargan
- Verifica que seleccionaste el archivo correcto: `packages/tokens/src/tokens/colors.json`
- Asegúrate de que el archivo tiene el formato JSON correcto

### El color picker no aparece
- Verifica que estás usando un navegador moderno
- Prueba hacer click directamente en el input de color pequeño

### Los cambios no se reflejan después de compilar
```bash
# Verifica que reemplazaste el archivo correcto
ls -la packages/tokens/src/tokens/colors.json

# Recompila tokens
pnpm --filter @sd/tokens build

# Recompila todo si es necesario
pnpm build
```

## Mantenimiento

El editor está completamente autocontenido en un solo archivo Astro. Para actualizarlo:

1. Edita: `docs/src/pages/tools/color-editor.astro`
2. Los estilos están en la sección `<style>`
3. La lógica está en la sección `<script>`

## Arquitectura Simplificada

```
Antes (complejo):
- color-editor.html (standalone)
- _colors-editor.css (generado)
- sync-colors.mjs (script de sincronización)
- Múltiples comandos pnpm

Ahora (simple):
- Solo: docs/src/pages/tools/color-editor.astro
- Integrado en la documentación
- Sin archivos temporales
- Sin scripts de sincronización
```

## Ventajas de la Solución Actual

✅ **Simple** - Un solo archivo, todo integrado  
✅ **Centralizado** - Parte de la documentación oficial  
✅ **Sin dependencias** - No requiere archivos auxiliares  
✅ **Fácil de mantener** - Todo en un solo lugar  
✅ **Accesible** - Disponible cuando se despliega la documentación  
✅ **Visual** - Color pickers nativos 100% funcionales  
