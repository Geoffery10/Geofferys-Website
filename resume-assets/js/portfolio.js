const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  reduce = matchMedia("(prefers-reduced-motion: reduce)");
function activate(el) {
  el.classList.remove("appear");
  void el.offsetWidth;
  el.classList.add("appear");
}
function choose(sel, i) {
  all(sel).forEach((el, n) => el.setAttribute("aria-pressed", String(n === i)));
}
function wire(sel, fn) {
  all(sel).forEach((el, i) => el.addEventListener("click", () => fn(i)));
}
// Keep bookmarks from the previous portfolio working.
const oldSections = { "#home": "#top", "#about": "#experience", "#portfolio": "#agents" };
function restoreBookmark() {
  const target = oldSections[location.hash];
  if (target) $(target).scrollIntoView();
}
window.addEventListener("hashchange", restoreBookmark);
restoreBookmark();
