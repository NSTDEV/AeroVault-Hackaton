import { translations, readLanguage, saveLanguage } from "./i18n/index.js";
import "./scroll.js";

const languagePicker = document.getElementById("landing-language");
const text = document.querySelectorAll("[data-t]");
const labels = document.querySelectorAll("[data-t-label]");

function updateLanguage(language) {
  const words = translations[language].landing;
  document.documentElement.lang = language === "es" ? "es-AR" : "en";
  languagePicker.value = language;
  for (const element of text) {
    element.textContent = words[element.dataset.t];
  }
  for (const element of labels) {
    element.setAttribute("aria-label", words[element.dataset.tLabel]);
  }
}

updateLanguage(readLanguage());
languagePicker.addEventListener("change", () => {
  updateLanguage(languagePicker.value);
  saveLanguage(languagePicker.value);
});

const navbarStopDistance = 24;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const supportsScrollEnd = "onscrollend" in document;
let previousScrollY = window.scrollY;
let approachingNavbar = false;
let settleTimer;

function settleNavbar() {
  if (!approachingNavbar) return;
  approachingNavbar = false;
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  approachingNavbar = y > 0 && y <= navbarStopDistance && y < previousScrollY;
  previousScrollY = y;

  if (!supportsScrollEnd) {
    clearTimeout(settleTimer);
    if (approachingNavbar) settleTimer = setTimeout(settleNavbar, 140);
  }
}, { passive: true });

if (supportsScrollEnd) document.addEventListener("scrollend", settleNavbar);
