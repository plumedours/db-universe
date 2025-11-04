import { Link } from "react-router-dom";
import { useState } from "react";

const CharacterCard = ({ character }) => {
  const [imageError, setImageError] = useState(false);

  const getRaceBadgeClass = (race) => {
    const raceClasses = {
      Saiyan: "badge-saiyan",
      Namekian: "badge-namek",
      Human: "badge-human",
      "Frieza Race": "badge-frieza",
      Android: "bg-gray-500 text-white",
    };
    return raceClasses[race] || "bg-gray-400 text-white";
  };

  return (
    <div className="character-card rounded-xl p-4 group cursor-pointer">
      <Link to={`/characters/${character.id}`}>
        <div className="relative overflow-hidden rounded-lg mb-4">
          {character.image && !imageError ? (
            <img
              src={character.image}
              alt={character.name}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-48 bg-linear-to-br from-db-orange to-db-red flex items-center justify-center">
              <span className="text-white font-orbitron text-4xl">?</span>
            </div>
          )}

          <div className="absolute top-2 right-2">
            <span
              className={`px-2 py-1 rounded-full text-xs font-semibold ${getRaceBadgeClass(
                character.race
              )}`}
            >
              {character.race}
            </span>
          </div>
        </div>

        <h3 className="font-orbitron text-xl text-white mb-2 group-hover:text-db-yellow transition-colors">
          {character.name}
        </h3>

        <div className="space-y-2">
          <p className="text-text-muted text-sm">
            <strong>Affiliation:</strong> {character.affiliation || "Inconnue"}
          </p>
          {character.power_level && (
            <p className="text-text-muted text-sm">
              <strong>Power Level:</strong>{" "}
              {character.power_level.toLocaleString()}
            </p>
          )}
        </div>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-db-orange text-sm font-semibold">
            Voir détails →
          </span>
        </div>
      </Link>
    </div>
  );
};

export default CharacterCard;
