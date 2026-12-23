// Runs before first paint so reveal animations start hidden without a flash.
// Does nothing for visitors who prefer reduced motion. See src/styles/common/_reveal.scss.
// It is a separate file (not inline in index.html) so the Content-Security-Policy can
// stay strict: script-src 'self' with no 'unsafe-inline'.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
}
