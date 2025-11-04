import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

const Home = () => {
  const { t } = useI18n();

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <div className="ki-effect rounded-2xl p-8 max-w-4xl mx-auto">
          <h1 className="font-orbitron font-black text-5xl md:text-7xl bg-gradient-to-r from-db-orange via-db-yellow to-db-red bg-clip-text text-transparent">
            {t("home_title")}
          </h1>
          <p className="font-rajdhani text-xl md:text-2xl text-gray-300 mt-4">
            {t("home_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Link
            to="/characters"
            className="db-gradient p-6 rounded-xl text-center hover:scale-105 transition-transform"
          >
            <h3 className="font-orbitron text-xl">{t("home_char_title")}</h3>
            <p className="text-sm mt-2">{t("home_char_subtitle")}</p>
          </Link>

          <Link
            to="/planets"
            className="bg-db-blue p-6 rounded-xl text-center hover:scale-105 transition-transform"
          >
            <h3 className="font-orbitron text-xl">{t("home_plan_title")}</h3>
            <p className="text-sm mt-2">{t("home_plan_subtitle")}</p>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
