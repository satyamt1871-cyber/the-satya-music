// THE SATYA MUSIC — AUTOMATIC + MANUAL PHOTO CAROUSELS

const coursePhotos = [
  "images/course-01.jpg",
  "images/course-02.jpg",
  "images/course-03.jpg"
];

const galleryPhotos = [
  "images/tsm001.png",
  "images/tsm002.png",
  "images/tsm003.png",
  "images/tsm004.png"
];

function createCarouselItems(photos, className, altText, duplicate = false) {
  return photos.map((photo) => {
    const item = document.createElement("div");
    item.className = `carousel-item ${className}`;

    const image = document.createElement("img");
    image.src = photo;
    image.alt = duplicate ? "" : altText;
    image.loading = "eager";
    image.decoding = "async";
    image.draggable = false;
    item.appendChild(image);

    if (duplicate) item.setAttribute("aria-hidden", "true");
    return item;
  });
}

function initialiseCarousel(trackId, photos, className, altText, speed) {
  const track = document.getElementById(trackId);
  if (!track || !photos.length) return null;

  track.replaceChildren();
  const originals = createCarouselItems(photos, className, altText);
  const duplicates = createCarouselItems(photos, className, altText, true);
  [...originals, ...duplicates].forEach(item => track.appendChild(item));

  const carousel = track.parentElement;
  const previousButton = carousel.querySelector(".carousel-prev");
  const nextButton = carousel.querySelector(".carousel-next");
  let position = 0;
  let animationFrame = null;
  let isPaused = false;
  let previousTime = 0;
  let loopWidth = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPosition = 0;

  function render() {
    if (loopWidth > 0) {
      position = ((position % loopWidth) + loopWidth) % loopWidth;
      track.style.transform = `translate3d(${-position}px, 0, 0)`;
    }
  }

  function calculateWidth() {
    const items = Array.from(track.children).slice(0, photos.length);
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    loopWidth = items.reduce((total, item) => total + item.getBoundingClientRect().width, 0)
      + gap * photos.length;
    render();
  }

  function animate(timestamp) {
    if (!previousTime) previousTime = timestamp;
    const deltaSeconds = Math.min((timestamp - previousTime) / 1000, 0.05);
    previousTime = timestamp;

    if (!isPaused && !isDragging && loopWidth > 0 && !prefersReducedMotion.matches) {
      position += speed * deltaSeconds;
      render();
    }
    animationFrame = window.requestAnimationFrame(animate);
  }

  function move(direction) {
    const firstItem = track.children[0];
    if (!firstItem) return;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    position += direction * (firstItem.getBoundingClientRect().width + gap);
    render();
    isPaused = true;
    window.clearTimeout(move.resumeTimer);
    move.resumeTimer = window.setTimeout(() => { isPaused = false; }, 1800);
  }

  previousButton?.addEventListener("click", () => move(-1));
  nextButton?.addEventListener("click", () => move(1));

  // Mouse and touch dragging provide direct manual scrolling.
  carousel.addEventListener("pointerdown", event => {
    if (event.target.closest("button")) return;
    isDragging = true;
    dragStartX = event.clientX;
    dragStartPosition = position;
    carousel.setPointerCapture?.(event.pointerId);
  });
  carousel.addEventListener("pointermove", event => {
    if (!isDragging) return;
    position = dragStartPosition - (event.clientX - dragStartX);
    render();
  });
  const stopDragging = () => { isDragging = false; };
  carousel.addEventListener("pointerup", stopDragging);
  carousel.addEventListener("pointercancel", stopDragging);

  const imagePromises = originals.map(item => {
    const img = item.querySelector("img");
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  });

  Promise.all(imagePromises).then(() => {
    calculateWidth();
    if (animationFrame === null) animationFrame = window.requestAnimationFrame(animate);
  });
  window.addEventListener("resize", calculateWidth, { passive: true });
  carousel.addEventListener("mouseenter", () => { isPaused = true; });
  carousel.addEventListener("mouseleave", () => { if (!isDragging) isPaused = false; });
  carousel.addEventListener("touchstart", () => { isPaused = true; }, { passive: true });
  carousel.addEventListener("touchend", () => { isPaused = false; }, { passive: true });
  carousel.addEventListener("touchcancel", () => { isPaused = false; }, { passive: true });

  return {
    toggle() { isPaused = !isPaused; return isPaused; }
  };
}

document.addEventListener("DOMContentLoaded", () => {
  initialiseCarousel("coursesTrack", coursePhotos, "course-item", "Music course", 34);

  const gallery = initialiseCarousel(
    "galleryTrack", galleryPhotos, "gallery-item", "The Satya Music gallery", 40
  );

  const toggleButton = document.getElementById("galleryToggle");
  if (toggleButton && gallery) {
    toggleButton.addEventListener("click", () => {
      const paused = gallery.toggle();
      toggleButton.innerHTML = paused
        ? '<i class="fa-solid fa-play"></i>'
        : '<i class="fa-solid fa-pause"></i>';
      toggleButton.setAttribute("aria-label", paused ? "Play gallery" : "Pause gallery");
    });
  }
});
