import * as es from "./es.js";
import * as en from "./en.js";

export const translations = { es, en };
const languageKey = "aerogarden-lang";

export function readLanguage() {
  try {
    return localStorage.getItem(languageKey) === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export function saveLanguage(language) {
  try {
    localStorage.setItem(languageKey, language);
  } catch {}
}
