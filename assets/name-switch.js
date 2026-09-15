document.querySelectorAll(".name-switch").forEach((button) => {
  const names = Array.from(button.querySelectorAll(".name-option"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let timer;
  let hovering = false;
  const stop = () => {
    window.clearInterval(timer);
    timer = undefined;
  };
  const show = (next) => {
    index = next;
    names.forEach((name, i) => name.classList.toggle("is-active", i === index));
    button.setAttribute("aria-label",
      `Hi, I’m ${names[index].textContent} Activate to cycle through my names: Tianci, Sebastian, 印天慈.`);
  };
  const advance = () => show((index + 1) % names.length);
  const start = () => {
    if (timer !== undefined) return;
    advance();
    if (!reducedMotion.matches) timer = window.setInterval(advance, 1800);
  };
  const reset = () => { stop(); show(0); };
  button.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" || event.pointerType === "pen") {
      hovering = true;
      start();
    }
  });
  button.addEventListener("pointerleave", () => {
    hovering = false;
    if (!button.matches(":focus-visible")) reset();
  });
  button.addEventListener("focus", () => {
    if (button.matches(":focus-visible") && !hovering) start();
  });
  button.addEventListener("blur", () => { if (!hovering) reset(); });
  button.addEventListener("click", () => { stop(); advance(); });
  button.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      reset();
      button.blur();
    }
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) reset(); });
  reducedMotion.addEventListener("change", stop);
});
