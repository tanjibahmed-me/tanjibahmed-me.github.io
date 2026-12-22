let watch: IntersectionObserver | undefined;

/**
 * Pass as `ref` next to the `rise` class. Browsers with scroll timelines animate
 * in CSS (global.css); the others play the same move once as the card comes in.
 */
export const rise = (el: HTMLElement | null) => {
  if (
    !el ||
    CSS.supports("animation-timeline: view()") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  watch ??= new IntersectionObserver((entries, self) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      self.unobserve(target);
      target.animate(
        [
          { opacity: 0.3, translate: "0 56px" },
          { opacity: 1, translate: "0" },
        ],
        { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }
  });
  watch.observe(el);
};
