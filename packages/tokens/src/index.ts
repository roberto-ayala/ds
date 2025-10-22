export * from '../dist/tokens.js';

export interface Theme {
  name: string;
  tokens: {
    colors?: Record<string, string>;
    typography?: Record<string, string>;
    spacing?: Record<string, string>;
    shadows?: Record<string, string>;
    borders?: Record<string, string>;
  };
  components?: Record<string, Record<string, string>>;
}

export function createTheme(theme: Theme): Theme {
  return theme;
}

export function applyTheme(theme: Theme, root: HTMLElement = document.documentElement): void {
  Object.entries(theme.tokens).forEach(([category, tokens]) => {
    Object.entries(tokens).forEach(([key, value]) => {
      root.style.setProperty(`--sd-${category}-${key}`, value);
    });
  });
}
