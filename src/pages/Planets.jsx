import { useState, useEffect } from "react";
import { getPlanets } from "../services/localDb";
import { useLang, useI18n } from "../i18n";
import Loading from "../components/common/Loading";

const Planets = () => {
  const [planetsData, setPlanetsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { lang } = useLang();
    const { t } = useI18n();
  

  useEffect(() => {
    const loadPlanets = async () => {
      try {
        setLoading(true);
        const response = await getPlanets(lang);
        const items = response?.data?.items || response?.data || [];
        setPlanetsData(items);
        setError(null);
      } catch (error) {
        console.error("Error fetching planets:", error);
        setError("API non disponible pour les planètes");
      } finally {
        setLoading(false);
      }
    };

    loadPlanets();
  }, [lang]);

  if (loading) return <Loading text={t("loading_label")} />;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-orbitron text-4xl md:text-5xl text-white mb-4">
          {t("planets_subtitle_page")}
        </h1>
        <p className="text-text-muted text-lg">{t("planets_title_page")}</p>
        {error && (
          <div className="bg-db-red/20 border border-db-red rounded-lg p-3 mt-4 inline-block">
            <p className="text-db-red text-sm">{error}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {planetsData.map((planet) => (
          <div key={planet.id} className="character-card rounded-xl p-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-db-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-orbitron text-2xl">🌍</span>
              </div>

              <h3 className="font-orbitron text-xl text-white mb-2">
                {planet.name}
              </h3>

              {planet.description && (
                <p className="text-text-muted text-sm mb-4">
                  {planet.description}
                </p>
              )}

              <div className="space-y-2 text-sm text-text-muted">
                {planet.population && (
                  <p>Population: {planet.population.toLocaleString()}</p>
                )}
                {planet.affiliation && <p>Affiliation: {planet.affiliation}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {planetsData.length === 0 && !loading && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🌌</div>
          <h3 className="font-orbitron text-2xl text-white mb-2">
            Aucune planète trouvée
          </h3>
          <p className="text-text-muted">
            Les données des planètes ne sont pas disponibles pour le moment
          </p>
        </div>
      )}
    </div>
  );
};

export default Planets;
