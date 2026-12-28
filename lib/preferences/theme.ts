export const defaultTheme = "dark";
export const themes = [defaultTheme, "light", "system"] as const;
export type Theme = (typeof themes)[number];
export const themeKey = "portfolio.theme";

// Apply a saved theme before first paint. CSS resolves system mode live.
export const themeBootstrap = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeKey)});
    if (${JSON.stringify(themes)}.includes(theme)) {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;
