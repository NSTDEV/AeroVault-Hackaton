const languagePicker = document.getElementById("landing-language");
const languageKey = "aerogarden-lang";
const text = [...document.querySelectorAll("[data-en]")].map((element) => [element, element.textContent]);
const labels = [...document.querySelectorAll("[data-en-label]")].map((element) => [element, element.getAttribute("aria-label")]);

function updateLanguage(language) {
  const english = language === "en";
  document.documentElement.lang = english ? "en" : "es-AR";
  languagePicker.value = english ? "en" : "es";
  for (const [element, spanish] of text) {
    element.textContent = english ? element.dataset.en : spanish;
  }
  for (const [element, spanish] of labels) {
    element.setAttribute("aria-label", english ? element.dataset.enLabel : spanish);
  }
}

try { updateLanguage(localStorage.getItem(languageKey)); } catch {}
languagePicker.addEventListener("change", () => {
  updateLanguage(languagePicker.value);
  try { localStorage.setItem(languageKey, languagePicker.value); } catch {}
});
