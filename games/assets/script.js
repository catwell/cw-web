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
