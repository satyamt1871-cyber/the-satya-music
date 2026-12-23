const track = document.getElementById("gallery-track");
if (Array.isArray(galleryPhotos) && galleryPhotos.length && track) {
  const createImages = () => galleryPhotos.map((src, i) => {
    const img = document.createElement("img");
    img.className = "gallery-image"; img.src = src;
    img.alt = `The Satya Music classroom photograph ${i + 1}`; return img;
  });
  [...createImages(), ...createImages()].forEach(img => track.appendChild(img));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
const toggle = document.getElementById("gallery-toggle");
if (toggle && track) { let paused = false; toggle.addEventListener("click", () => {
  paused = !paused; track.style.animationPlayState = paused ? "paused" : "running";
  toggle.textContent = paused ? "▶" : "Ⅱ";
  toggle.setAttribute("aria-label", paused ? "Play photo carousel" : "Pause photo carousel");
}); }
