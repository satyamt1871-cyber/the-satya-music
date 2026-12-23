// Add or remove image paths here. Filenames must match the images folder exactly.
const galleryPhotos = [
  "images/tsm001.png",
  "images/tsm002.png",
  "images/tsm003.png",
  "images/tsm004.png"
];

(() => {
  const track = document.getElementById("gallery-track");
  const viewport = document.getElementById("gallery-window");
  const toggle = document.getElementById("gallery-toggle");

  if (!track || !viewport || !toggle) return;

  let paused = false;
  let animationFrame = null;
  let lastTime = 0;
  let resumeTimer = null;
  const speed = 24; // pixels per second

  // Build the gallery without an empty placeholder.
  galleryPhotos.forEach((src, index) => {
    const img = document.createElement("img");
    img.className = "gallery-image";
    img.src = src;
    img.alt = `The Satya Music class photo ${index + 1}`;
    img.loading = index < 2 ? "eager" : "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => img.remove());
    track.appendChild(img);
  });

  // If there are no photos, keep the gallery empty and hide its controls.
  if (!galleryPhotos.length) {
    toggle.hidden = true;
    return;
  }

  // Duplicate the photos once to create a seamless loop.
  galleryPhotos.forEach((src, index) => {
    const img = document.createElement("img");
    img.className = "gallery-image";
    img.src = src;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => img.remove());
    track.appendChild(img);
  });

  function updateToggle() {
    toggle.textContent = paused ? "▶" : "Ⅱ";
    toggle.setAttribute("aria-label", paused ? "Play photo carousel" : "Pause photo carousel");
    toggle.setAttribute("aria-pressed", String(paused));
  }

  function stopAnimation() {
    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    lastTime = 0;
  }

  function animate(timestamp) {
    if (paused) return;
    if (lastTime) {
      const elapsed = Math.min((timestamp - lastTime) / 1000, 0.05);
      viewport.scrollLeft += speed * elapsed;
      const loopPoint = track.scrollWidth / 2;
      if (loopPoint > 0 && viewport.scrollLeft >= loopPoint) {
        viewport.scrollLeft -= loopPoint;
      }
    }
    lastTime = timestamp;
    animationFrame = requestAnimationFrame(animate);
  }

  function startAnimation() {
    stopAnimation();
    if (!paused) animationFrame = requestAnimationFrame(animate);
  }

  function pauseForManualUse() {
    if (paused) return;
    stopAnimation();
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(startAnimation, 500);
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    clearTimeout(resumeTimer);
    updateToggle();
    if (paused) stopAnimation();
    else startAnimation();
  });

  // Pause briefly while visitors swipe, drag, or use the gallery.
  viewport.addEventListener("pointerdown", pauseForManualUse, { passive: true });
  viewport.addEventListener("touchstart", pauseForManualUse, { passive: true });
  viewport.addEventListener("wheel", pauseForManualUse, { passive: true });
  viewport.addEventListener("keydown", pauseForManualUse);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAnimation();
    else if (!paused) startAnimation();
  });

  updateToggle();
  startAnimation();
})();
