import { translations, readLanguage, saveLanguage } from "./i18n/index.js";
import { gardenAudio } from "./sounds.js";
import "./scroll.js";

const languagePicker = document.getElementById("landing-language");
const soundButton = document.getElementById("landing-sound");
const gardenLink = document.querySelector(".landing-cta");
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
  const soundLabel = translations[language].garden.sound;
  soundButton.setAttribute("aria-label", soundLabel);
  soundButton.title = soundLabel;
}

function updateSoundButton() {
  soundButton.setAttribute("aria-pressed", String(gardenAudio.enabled));
}

soundButton.hidden = !gardenAudio.available;
updateSoundButton();
soundButton.addEventListener("click", () => {
  gardenAudio.toggle();
  updateSoundButton();
});

updateLanguage(readLanguage());
languagePicker.addEventListener("change", () => {
  updateLanguage(languagePicker.value);
  saveLanguage(languagePicker.value);
  void gardenAudio.play("select");
});
document.querySelector(".landing-how").addEventListener("click", () => void gardenAudio.play("select"));
gardenLink.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
    || !gardenAudio.available || !gardenAudio.enabled) return;
  event.preventDefault();
  void gardenAudio.play("select");
  // Give the short cue time to play before leaving the page.
  window.setTimeout(() => window.location.assign(gardenLink.href), 120);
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
