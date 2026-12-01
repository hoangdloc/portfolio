export const themes = ["dark", "light", "system"] as const;
export type Theme = (typeof themes)[number];
export const themeKey = "portfolio.theme";
export const localeKey = "portfolio.language";

export function readChoice<T extends string>(
  key: string,
  options: readonly T[],
  fallback: T,
): T {
  try {
    const value = localStorage.getItem(key);
    return options.find((option) => option === value) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveChoice(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The selection still applies for this visit when storage is unavailable.
  }
}

// Apply a saved theme before first paint. CSS resolves system mode live.
export const themeBootstrap = `var root=document.documentElement;root.classList.add("m-enter");var hold=getComputedStyle(root).getPropertyValue("--motion-hero-hold").trim();var delay=parseFloat(hold)*(hold.endsWith("ms")?1:1000);setTimeout(()=>root.classList.add("m-enter-done"),Number.isFinite(delay)?delay:700);try{var t=localStorage.getItem(${JSON.stringify(themeKey)});if(${JSON.stringify(themes)}.includes(t))document.documentElement.dataset.theme=t}catch{}`;
