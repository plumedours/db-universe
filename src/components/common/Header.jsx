import { Link, useLocation } from "react-router-dom";
import { useI18n, useLang } from "../../i18n";

const Header = () => {
  const location = useLocation();
  const { t } = useI18n();
  const { lang, setLang } = useLang();

  const navItems = [
    { path: "/", label: t("home") },
    { path: "/characters", label: t("characters") },
    { path: "/planets", label: t("planets") },
    // { path: "/techniques", label: t("techniques") },
  ];

  return (
    <header className="db-gradient border-b-4 border-db-yellow shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:power-up-effect transition-all">
              <span className="text-db-orange font-orbitron font-black text-xl">
                龍
              </span>
            </div>
            <h1 className="font-orbitron font-black text-2xl text-white text-glow">
              DB Universe
            </h1>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-rajdhani font-semibold px-4 py-2 rounded-lg transition-all ${
                  location.pathname === item.path
                    ? "bg-white text-db-orange shadow-lg"
                    : "text-white hover:bg-white/20 hover:text-glow-orange"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Toggle FR/EN */}
            <div className="ml-4 flex items-center gap-2 bg-white/10 rounded-lg p-1">
              <button
                type="button"
                aria-label="Français"
                aria-pressed={lang === "fr"}
                onClick={() => setLang("fr")}
                className={`px-3 py-1 rounded-md font-rajdhani font-semibold cursor-pointer ${
                  lang === "fr"
                    ? "bg-white text-db-orange"
                    : "text-white hover:bg-white/20"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                aria-label="English"
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-md font-rajdhani font-semibold cursor-pointer ${
                  lang === "en"
                    ? "bg-white text-db-orange"
                    : "text-white hover:bg-white/20"
                }`}
              >
                EN
              </button>
            </div>
          </nav>

          {/* Menu mobile (icône) */}
          <div className="md:hidden">
            <button
              className="text-white p-2 rounded-lg hover:bg-white/20"
              aria-label="Menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
