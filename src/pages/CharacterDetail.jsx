import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { getCharacter } from "../services/localDb";
import Loading from "../components/common/Loading";
import Button from "../components/ui/Button";
import { useLang, useI18n } from "../i18n";

function formatKiValue(raw) {
  if (!raw) return "";
  const s = String(raw).trim();
  const numericOnly = s.replace(/[._,\s]/g, "");
  if (/^\d+$/.test(numericOnly)) {
    try {
      return new Intl.NumberFormat().format(Number(numericOnly));
    } catch {
      return s;
    }
  }
  return s;
}

const CharacterDetail = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { lang } = useLang();
  const { t } = useI18n();

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        setLoading(true);
        const res = await getCharacter(Number(id), lang);
        setCharacter(res.data);
      } catch (err) {
        setError(t("character_not_found") || "Personnage non trouvé");
        console.error("Error fetching character:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCharacter();
  }, [id, lang]); // ne pas inclure t ici

  const kiDisplay = useMemo(() => formatKiValue(character?.ki), [character]);
  const maxKiDisplay = useMemo(
    () => formatKiValue(character?.maxKi),
    [character]
  );
  const planetName = character?.originPlanet?.name || "";

  /** 🔗 Fonction de partage */
  const handleShare = async () => {
    if (!character) return;
    const shareUrl = window.location.href;
    const title = `Dragon Ball Universe — ${character.name}`;
    const text =
      lang === "fr"
        ? `Découvrez la fiche de ${character.name} sur Dragon Ball Universe :`
        : `Discover ${character.name}'s profile on Dragon Ball Universe:`;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
      } catch (err) {
        console.warn("Share canceled or failed:", err);
      }
    } else {
      // fallback: copie du lien
      try {
        await navigator.clipboard.writeText(shareUrl);
        alert(
          lang === "fr"
            ? "Lien copié dans le presse-papiers ✅"
            : "Link copied to clipboard ✅"
        );
      } catch {
        alert(shareUrl);
      }
    }
  };

  if (loading) return <Loading text={t("loading_label") || "Chargement..."} />;
  if (error)
    return <div className="text-center py-16 text-db-red text-xl">{error}</div>;
  if (!character) return null;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Bouton retour */}
      <Link
        to="/characters"
        className="inline-flex items-center text-db-blue hover:text-db-blue-light mb-6"
      >
        <svg
          className="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        {t("returnChar") || "Retour aux personnages"}
      </Link>

      <div className="character-card rounded-2xl p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="flex justify-center">
            {character.image ? (
              <img
                src={character.image}
                alt={character.name}
                className="w-full max-w-sm rounded-2xl shadow-2xl"
              />
            ) : (
              <div className="w-full max-w-sm h-96 db-gradient rounded-2xl flex items-center justify-center">
                <span className="text-white font-orbitron text-6xl">?</span>
              </div>
            )}
          </div>

          {/* Informations */}
          <div className="space-y-6">
            <div>
              <h1 className="font-orbitron text-4xl md:text-5xl text-white mb-2">
                {character.name}
              </h1>
              <div className="flex flex-wrap gap-2">
                {character.race && (
                  <span className="badge-saiyan px-3 py-1 rounded-full text-sm font-semibold">
                    {character.race}
                  </span>
                )}
                {character.affiliation && (
                  <span className="bg-db-blue px-3 py-1 rounded-full text-sm font-semibold text-white">
                    {character.affiliation}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {character.description && (
                <div>
                  <h3 className="font-orbitron text-xl text-db-yellow mb-2">
                    {t("description") || "Description"}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {character.description}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                {!!kiDisplay && (
                  <div className="bg-background-darker rounded-lg p-4 text-center">
                    <div className="text-2xl font-orbitron text-db-orange">
                      {kiDisplay}
                    </div>
                    <div className="text-sm text-text-muted">
                      {t("powerLevel") || "KI / Power Level"}
                    </div>
                  </div>
                )}

                {!!maxKiDisplay && (
                  <div className="bg-background-darker rounded-lg p-4 text-center">
                    <div className="text-2xl font-orbitron text-db-orange">
                      {maxKiDisplay}
                    </div>
                    <div className="text-sm text-text-muted">
                      {t("maxPowerLevel") || "KI max"}
                    </div>
                  </div>
                )}

                {!!planetName && (
                  <div className="bg-background-darker rounded-lg p-4 text-center col-span-2">
                    <div className="text-lg font-orbitron text-db-blue">
                      {planetName}
                    </div>
                    <div className="text-sm text-text-muted">
                      {t("planet") || "Planète d’origine"}
                    </div>
                  </div>
                )}
              </div>

              {Array.isArray(character.techniques) &&
                character.techniques.length > 0 && (
                  <div>
                    <h3 className="font-orbitron text-xl text-db-yellow mb-2">
                      {t("techniques") || "Techniques"}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {character.techniques.map((technique, index) => (
                        <span
                          key={index}
                          className="bg-db-purple/20 text-db-purple-light px-3 py-1 rounded-full text-sm"
                        >
                          {technique}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="ghost" onClick={handleShare}>
                {t("share") || "Partager"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;
