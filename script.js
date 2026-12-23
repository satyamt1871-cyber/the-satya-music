// Add your classroom photo filenames to this list after uploading them to /images.
// Example: const galleryPhotos = ["images/class-1.jpg", "images/class-2.jpg"];
const galleryPhotos = [];

const track = document.getElementById("gallery-track");
if (galleryPhotos.length && track) {
  const makeImages = () => galleryPhotos.map((src, index) => {
    const img = document.createElement("img");
    img.className = "gallery-item";
    img.src = src;
    img.alt = `The Satya Music classroom photograph ${index + 1}`;
    return img;
  });
  [...makeImages(), ...makeImages()].forEach(img => track.appendChild(img));
}
document.getElementById("year").textContent = new Date().getFullYear();

const pauseButton = document.getElementById("gallery-pause");
const galleryTrack = document.getElementById("gallery-track");
let paused = false;
pauseButton.addEventListener("click", () => {
  paused = !paused;
  galleryTrack.style.animationPlayState = paused ? "paused" : "running";
  pauseButton.textContent = paused ? "▶" : "Ⅱ";
  pauseButton.setAttribute("aria-label", paused ? "Play photo carousel" : "Pause photo carousel");
});
