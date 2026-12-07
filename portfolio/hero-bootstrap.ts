// Give the hero a short grace period to start animating before revealing the text.
export const heroBootstrap = `{
  const root = document.documentElement;
  root.classList.add("m-enter");
  const hold = getComputedStyle(root).getPropertyValue("--motion-hero-hold").trim();
  const delay = parseFloat(hold) * (hold.endsWith("ms") ? 1 : 1000);
  setTimeout(() => root.classList.add("m-enter-done"), Number.isFinite(delay) ? delay : 700);
}`;
