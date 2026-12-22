(() => {
  if (!("IntersectionObserver" in window)) return;

  const selector = "[data-reveal]";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const observed = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("reveal-visible");
      observer.unobserve(target);
    }
  }, { rootMargin: "0px 0px -30px 0px" });

  function observe(element) {
    if (observed.has(element)) return;
    observed.add(element);
    element.classList.add("reveal-ready");
    observer.observe(element);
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
      element.classList.add("reveal-visible");
      observer.unobserve(element);
      element = element.parentElement.closest(selector);
    }
  });
})();
