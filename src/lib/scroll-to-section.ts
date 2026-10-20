import type Lenis from "lenis";

export function scrollToSection(id: string, lenis?: Lenis, preserveHash = false) {
  const section = document.getElementById(id);
  if (!section) {
    window.location.assign(`/#${id}`);
    return;
  }

  if (!preserveHash) {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  const viewportHeight = window.innerHeight;
  const heading = section.querySelector(":scope > header");
  const target = heading ?? section;
  const rect = target.getBoundingClientRect();
  const topInset = heading
    ? Math.min(180, Math.max(112, viewportHeight * 0.18))
    : Math.max(112, (viewportHeight - rect.height) / 2);
  const targetY = id === "inicio"
    ? 0
    : Math.min(
        Math.max(0, window.scrollY + rect.top - topInset),
        Math.max(0, document.documentElement.scrollHeight - viewportHeight),
      );

  if (lenis) {
    lenis.scrollTo(targetY);
    return;
  }

  window.scrollTo({
    top: targetY,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
