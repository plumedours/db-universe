import { getLang, setLang } from "../i18n/lang";
import { useState, useEffect } from "react";

export default function LangSwitch() {
  const [lang, set] = useState(getLang());
  useEffect(() => setLang(lang), [lang]);
  return (
    <div className="flex gap-2 items-center">
      <button
        className={`px-3 py-1 rounded ${lang === "fr" ? "bg-db-orange" : ""}`}
        onClick={() => set("fr")}
      >
        FR
      </button>
      <button
        className={`px-3 py-1 rounded ${lang === "en" ? "bg-db-orange" : ""}`}
        onClick={() => set("en")}
      >
        EN
      </button>
    </div>
  );
}
