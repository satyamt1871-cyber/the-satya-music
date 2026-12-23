// THE SATYA MUSIC — MAIN JAVASCRIPT

// Automatic copyright year
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Subtle hero logo parallax
const heroLogo = document.getElementById("heroLogo");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;

function updateLogoParallax() {
  if (!heroLogo) return;
  if (prefersReducedMotion.matches) {
    heroLogo.style.setProperty("--parallax-y", "0px");
  } else {
    const movement = Math.min(window.scrollY * 0.10, 28);
    heroLogo.style.setProperty("--parallax-y", `${movement}px`);
  }
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateLogoParallax);
    ticking = true;
  }
}, { passive: true });

updateLogoParallax();
