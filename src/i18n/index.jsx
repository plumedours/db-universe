import { createContext, useContext, useEffect, useMemo, useState } from "react";

const LangContext = createContext({ lang: "fr", setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    return saved === "en" ? "en" : "fr";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

// Mini dictionnaire des libellés de l’interface
const MESSAGES = {
  fr: {
    home: "Accueil",
    home_title: "DRAGON BALL UNIVERSE",
    home_subtitle: "Explorez l'univers légendaire de Dragon Ball",
    home_char_title: "Personnages",
    home_char_subtitle: "Découvrez tous les personnages",
    home_plan_title: "Planètes",
    home_plan_subtitle: "Découvrez l'univers",
    characters: "Personnages",
    planets: "Planètes",
    techniques: "Techniques",
    characters_title: "Personnages",
    planets_title: "Planètes",
    favorites: "Ajouter aux favoris",
    share: "Partager",
    returnChar: "Retourner aux personnages",
    planets_title_page: "Planètes de l'Univers",
    planets_subtitle_page: "Explorez les mondes de l'univers Dragon Ball",
    loading_label: "Chargement en cours...",
  },
  en: {
    home: "Home",
    home_title: "DRAGON BALL UNIVERSE",
    home_subtitle: "Explore the legendary world of Dragon Ball",
    home_char_title: "Characters",
    home_char_subtitle: "Discover all the characters",
    home_plan_title: "Planets",
    home_plan_subtitle: "Discover the universe",
    characters: "Characters",
    planets: "Planets",
    techniques: "Techniques",
    characters_title: "Characters",
    planets_title: "Planets",
    favorites: "Add to favorites",
    share: "Share",
    returnChar: "Return to characters",
    planets_title_page: "Planets of the Universe",
    planets_subtitle_page: "Explore the worlds of the Dragon Ball universe",
    loading_label: "Loading...",
  },
};

export function useI18n() {
  const { lang } = useLang();
  const t = (key) => (MESSAGES[lang] && MESSAGES[lang][key]) || key;
  return { t, lang };
}
