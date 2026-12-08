/* Programmatic scrolls (back to top, the project list) use the browser's own
   smooth scrolling. `behavior` is left unset so the `scroll-behavior` rule in
   globals.css decides, which also switches it off for reduced motion. */
export function scrollToY(y: number) {
  window.scrollTo({ top: y });
}
