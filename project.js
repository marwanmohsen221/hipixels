const box = document.getElementById("lightbox"), boxImg = box.querySelector("img");
document.querySelectorAll(".shot").forEach((b) => b.addEventListener("click", () => {
  boxImg.src = b.dataset.full; boxImg.alt = b.querySelector("img").alt; box.classList.add("open");
}));
box.addEventListener("click", (e) => { if (e.target !== boxImg) box.classList.remove("open"); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") box.classList.remove("open"); });
