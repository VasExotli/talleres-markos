import type { CSSProperties } from "react";

export type ThemeKey =
  | "swiss-precision"
  | "obsidian-racing"
  | "luxury-detailing"
  | "industrial-garage";

export type HeroVariant = "editorial" | "split" | "poster";

export type ColorMode = "light" | "dark";

export interface ThemePreset {
  id: ThemeKey;
  label: string;
  isDark: boolean;
  textureClass: string;
  cssVars: {
    "--surface": string;
    "--surface-elevated": string;
    "--surface-contrast": string;
    "--surface-contrast-elevated": string;
    "--ink": string;
    "--ink-muted": string;
    "--ink-contrast": string;
    "--ink-contrast-muted": string;
    "--accent": string;
    "--accent-hover": string;
    "--accent-ink": string;
    "--accent-on-surface": string;
    "--border-hairline": string;
    "--border-contrast": string;
    "--font-display": string;
    "--font-body": string;
    "--font-mono": string;
    "--radius-card": string;
    "--radius-btn": string;
  };
}

export const THEME_PRESETS: Record<ThemeKey, ThemePreset> = {
  "swiss-precision": {
    id: "swiss-precision",
    label: "Swiss Precision",
    isDark: false,
    textureClass: "texture-grid-light",
    cssVars: {
      "--surface": "#F4F4F5",
      "--surface-elevated": "#FFFFFF",
      "--surface-contrast": "#09090B",
      "--surface-contrast-elevated": "#141418",
      "--ink": "#09090B",
      "--ink-muted": "#52525B",
      "--ink-contrast": "#FAFAFA",
      "--ink-contrast-muted": "#A1A1AA",
      "--accent": "#C81E1E",
      "--accent-hover": "#A61818",
      "--accent-ink": "#FFFFFF",
      "--accent-on-surface": "#C81E1E",
      "--border-hairline": "rgba(9, 9, 11, 0.12)",
      "--border-contrast": "rgba(250, 250, 250, 0.14)",
      "--font-display": "'Space Grotesk', system-ui, sans-serif",
      "--font-body": "'Manrope', system-ui, sans-serif",
      "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
      "--radius-card": "2px",
      "--radius-btn": "2px",
    },
  },
  "obsidian-racing": {
    id: "obsidian-racing",
    label: "Obsidian Racing",
    isDark: true,
    textureClass: "texture-grid-dark",
    cssVars: {
      "--surface": "#09090B",
      "--surface-elevated": "#111114",
      "--surface-contrast": "#141418",
      "--surface-contrast-elevated": "#1D1D22",
      "--ink": "#FAFAFA",
      "--ink-muted": "#A1A1AA",
      "--ink-contrast": "#FAFAFA",
      "--ink-contrast-muted": "#A1A1AA",
      "--accent": "#EA580C",
      "--accent-hover": "#C2410C",
      "--accent-ink": "#FFFFFF",
      "--accent-on-surface": "#F97316",
      "--border-hairline": "rgba(250, 250, 250, 0.12)",
      "--border-contrast": "rgba(250, 250, 250, 0.14)",
      "--font-display": "'Space Grotesk', system-ui, sans-serif",
      "--font-body": "'Manrope', system-ui, sans-serif",
      "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
      "--radius-card": "0px",
      "--radius-btn": "0px",
    },
  },
  "luxury-detailing": {
    id: "luxury-detailing",
    label: "Luxury Detailing",
    isDark: true,
    textureClass: "texture-dots-gold",
    cssVars: {
      "--surface": "#111113",
      "--surface-elevated": "#18181C",
      "--surface-contrast": "#0A0A0C",
      "--surface-contrast-elevated": "#141418",
      "--ink": "#F5F5F4",
      "--ink-muted": "#A8A29E",
      "--ink-contrast": "#F5F5F4",
      "--ink-contrast-muted": "#A8A29E",
      "--accent": "#D4AF37",
      "--accent-hover": "#B89427",
      "--accent-ink": "#0A0A0C",
      "--accent-on-surface": "#D4AF37",
      "--border-hairline": "rgba(212, 175, 55, 0.18)",
      "--border-contrast": "rgba(212, 175, 55, 0.22)",
      "--font-display": "'Syne', system-ui, sans-serif",
      "--font-body": "'Manrope', system-ui, sans-serif",
      "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
      "--radius-card": "2px",
      "--radius-btn": "2px",
    },
  },
  "industrial-garage": {
    id: "industrial-garage",
    label: "Industrial Garage",
    isDark: false,
    textureClass: "texture-concrete-grid",
    cssVars: {
      "--surface": "#E7E5E4",
      "--surface-elevated": "#F5F5F4",
      "--surface-contrast": "#0C0A09",
      "--surface-contrast-elevated": "#1C1917",
      "--ink": "#0C0A09",
      "--ink-muted": "#57534E",
      "--ink-contrast": "#FAFAF9",
      "--ink-contrast-muted": "#A8A29E",
      "--accent": "#F59E0B",
      "--accent-hover": "#D97706",
      "--accent-ink": "#0C0A09",
      "--accent-on-surface": "#B45309",
      "--border-hairline": "rgba(12, 10, 9, 0.14)",
      "--border-contrast": "rgba(250, 250, 249, 0.14)",
      "--font-display": "'Barlow Condensed', system-ui, sans-serif",
      "--font-body": "'Manrope', system-ui, sans-serif",
      "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
      "--radius-card": "0px",
      "--radius-btn": "0px",
    },
  },
};

export function getThemeStyle(themeKey: ThemeKey): CSSProperties {
  return THEME_PRESETS[themeKey].cssVars as unknown as CSSProperties;
}

export function getResolvedTheme(
  themeKey: ThemeKey,
  mode: ColorMode
): { style: CSSProperties; textureClass: string; isDark: boolean } {
  const preset = THEME_PRESETS[themeKey];
  const wantDark = mode === "dark";

  if (wantDark === preset.isDark) {
    return {
      style: preset.cssVars as unknown as CSSProperties,
      textureClass: preset.textureClass,
      isDark: preset.isDark,
    };
  }

  if (wantDark) {
    const accentOnSurface =
      themeKey === "swiss-precision"
        ? "#F87171"
        : themeKey === "industrial-garage"
          ? "#FBBF24"
          : preset.cssVars["--accent-on-surface"];

    return {
      style: {
        ...preset.cssVars,
        "--surface": "#09090B",
        "--surface-elevated": "#111114",
        "--surface-contrast": "#141418",
        "--surface-contrast-elevated": "#1D1D22",
        "--ink": "#FAFAFA",
        "--ink-muted": "#A1A1AA",
        "--ink-contrast": "#FAFAFA",
        "--ink-contrast-muted": "#A1A1AA",
        "--accent-on-surface": accentOnSurface,
        "--border-hairline": "rgba(250, 250, 250, 0.12)",
        "--border-contrast": "rgba(250, 250, 250, 0.14)",
      } as unknown as CSSProperties,
      textureClass: "texture-grid-dark",
      isDark: true,
    };
  }

  const accentOnSurface =
    themeKey === "obsidian-racing"
      ? "#C2410C"
      : themeKey === "luxury-detailing"
        ? "#9A7B16"
        : preset.cssVars["--accent-on-surface"];

  return {
    style: {
      ...preset.cssVars,
      "--surface": "#F4F4F5",
      "--surface-elevated": "#FFFFFF",
      "--surface-contrast": "#09090B",
      "--surface-contrast-elevated": "#141418",
      "--ink": "#09090B",
      "--ink-muted": "#52525B",
      "--ink-contrast": "#FAFAFA",
      "--ink-contrast-muted": "#A1A1AA",
      "--accent-on-surface": accentOnSurface,
      "--border-hairline": "rgba(9, 9, 11, 0.12)",
      "--border-contrast": "rgba(250, 250, 250, 0.14)",
    } as unknown as CSSProperties,
    textureClass: "texture-grid-light",
    isDark: false,
  };
}
