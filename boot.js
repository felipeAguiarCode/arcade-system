(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (sessionStorage.getItem("afterburn-clock")) return;
    sessionStorage.setItem("afterburn-clock", "seen");
  } catch {}

  const screen = document.getElementById("boot-screen");
  const root = document.documentElement;
  screen.hidden = false;
  root.dataset.boot = "running";
  const minimum = performance.now() + 1650;
  function dismiss() {
    screen.classList.add("boot-finished");
    root.dataset.boot = "reveal";
    document.dispatchEvent(new Event("afterburn:reveal"));
    setTimeout(() => { delete root.dataset.boot; }, 1400);
    setTimeout(() => { screen.hidden = true; }, 300);
  }
  const fallback = setTimeout(dismiss, 2600);
  window.addEventListener("DOMContentLoaded", () => {
    clearTimeout(fallback);
    setTimeout(dismiss, Math.max(0, minimum - performance.now()));
  }, { once: true });
})();
