// Click any project image to see it full size
const box = document.createElement("dialog");
box.innerHTML = '<img alt=""><button type="button">Close</button>';
document.body.append(box);
box.addEventListener("click", () => box.close());
document.querySelectorAll("figure button").forEach(b => b.addEventListener("click", () => {
  const from = b.querySelector("img"), to = box.querySelector("img");
  to.src = from.src; to.alt = from.alt; box.showModal();
}));
