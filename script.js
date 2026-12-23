// Add uploaded photo paths here, for example:
// const galleryPhotos = ["images/class-1.jpg", "images/class-2.jpg"];
const galleryPhotos = [];
const track = document.getElementById("gallery-track");
if (galleryPhotos.length) {
  const make = () => galleryPhotos.map((src, i) => { const img = document.createElement("img"); img.className = "gallery-image"; img.src = src; img.alt = `The Satya Music classroom photograph ${i+1}`; return img; });
  [...make(), ...make()].forEach(img => track.appendChild(img));
}
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.getElementById("gallery-toggle"); let paused = false;
toggle.addEventListener("click", () => { paused = !paused; track.style.animationPlayState = paused ? "paused" : "running"; toggle.textContent = paused ? "▶" : "Ⅱ"; toggle.setAttribute("aria-label", paused ? "Play photo carousel" : "Pause photo carousel"); });
