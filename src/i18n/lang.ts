export type Lang = "fr" | "en";

const KEY = "lang";
export function getLang(): Lang {
  const v = localStorage.getItem(KEY);
  return v === "en" || v === "fr" ? v : "fr";
}
export function setLang(lang: Lang) {
  localStorage.setItem(KEY, lang);
}
