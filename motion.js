(() => {
  if (!("IntersectionObserver" in window)) return;

  const selector = "[data-reveal]";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const observed = new WeakSet();
  const staggerStep = 55;
  const staggerLimit = 6;
  const waiting = new Set();
  let started = document.documentElement.dataset.boot !== "running";
  let updatingInPlace = false;

  // Elements that arrive together enter one after another, with a capped total delay.
  const observer = new IntersectionObserver(entries => {
    const arriving = entries.filter(entry => entry.isIntersecting);
    arriving.forEach(({ target }, index) => {
      target.style.setProperty("--reveal-delay", `${Math.min(index, staggerLimit) * staggerStep}ms`);
      target.classList.add("reveal-visible");
      observer.unobserve(target);
    });
  }, { rootMargin: "0px 0px -7% 0px" });

  // Dropping the classes keeps the entrance from replaying when a hidden page returns.
  function settle(element) {
    element.classList.remove("reveal-ready", "reveal-visible");
    element.style.removeProperty("--reveal-delay");
    observer.unobserve(element);
    waiting.delete(element);
  }

  function observe(element) {
    if (observed.has(element)) return;
    observed.add(element);
    if (updatingInPlace) return;
    element.classList.add("reveal-ready");
    if (started) observer.observe(element);
    else waiting.add(element);
  }

  function addMotion(container) {
    if (container.matches(selector)) observe(container);
    for (const element of container.querySelectorAll(selector)) observe(element);
  }

  function forgetMotion(container) {
    if (container.matches(selector)) observer.unobserve(container);
    for (const element of container.querySelectorAll(selector)) observer.unobserve(element);
  }

  if (reducedMotion.matches) return;

  const main = document.getElementById("main-content");
  addMotion(main);
  document.addEventListener("afterburn:reveal", () => {
    started = true;
    for (const element of waiting) observer.observe(element);
    waiting.clear();
  }, { once: true });

  // Filters and toggles redraw content the reader is already looking at, so it appears at once.
  for (const type of ["input", "change", "click"]) {
    main.addEventListener(type, event => {
      if (type === "click" && !event.target.closest("button")) return;
      updatingInPlace = true;
      setTimeout(() => { updatingInPlace = false; });
    }, { capture: true });
  }
  main.addEventListener("animationend", event => {
    if (event.target.matches(".reveal-visible")) settle(event.target);
  });

  new MutationObserver(records => {
    for (const { addedNodes, removedNodes } of records) {
      for (const node of removedNodes) {
        if (node instanceof Element && !node.isConnected) forgetMotion(node);
      }
      for (const node of addedNodes) {
        if (node instanceof Element && node.isConnected) addMotion(node);
      }
    }
  }).observe(main, { childList: true, subtree: true });

  main.addEventListener("focusin", event => {
    let element = event.target.closest(selector);
    while (element) {
      settle(element);
      element = element.parentElement.closest(selector);
    }
  });
})();
