// The language asked in the address (#en or #fr), else French for a browser
// in French and English for the others. The style sheet shows the text of the
// language of the page; alt and aria-label have their French in data-fr.
function setLang() {
  let lang = navigator.language.startsWith("fr") ? "fr" : "en";
  if (location.hash === "#en" || location.hash === "#fr") lang = location.hash.slice(1);
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-fr]")) {
    const name = el.hasAttribute("alt") ? "alt" : "aria-label";
    el.dataset.en ??= el.getAttribute(name);
    el.setAttribute(name, el.dataset[lang]);
  }
}

setLang();
window.addEventListener("hashchange", setLang);

const viewer = document.getElementById("viewer");
const shown = viewer.querySelector("img");
const links = [...document.querySelectorAll(".screenshots a")];
let current = 0;

function show(i) {
  current = (i + links.length) % links.length;
  shown.src = links[current].href;
  shown.alt = links[current].querySelector("img").alt;
}

links.forEach((link, i) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    show(i);
    viewer.showModal();
  });
});

shown.addEventListener("click", () => show(current + 1));

// A click on the backdrop lands on the dialog itself.
viewer.addEventListener("click", (e) => {
  if (e.target === viewer) viewer.close();
});

document.addEventListener("keydown", (e) => {
  if (!viewer.open) return;
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
