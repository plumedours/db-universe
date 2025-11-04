import { useState } from "react";

const CharacterFilters = ({ onFilterChange, filters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const races = [
    "Tous",
    "Saiyan",
    "Human",
    "Namekian",
    "Frieza Race",
    "Android",
  ];
  const affiliations = [
    "Tous",
    "Z Fighter",
    "Frieza Force",
    "Red Ribbon Army",
    "Other",
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-background-dark rounded-lg p-6 space-y-4">
      <h3 className="font-orbitron text-xl text-white mb-4">Filtres</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Filtre par race */}
        <div>
          <label className="block text-sm font-semibold text-text-muted mb-2">
            Race
          </label>
          <select
            value={localFilters.race}
            onChange={(e) => handleFilterChange("race", e.target.value)}
            className="w-full bg-background-darker border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-db-orange"
          >
            {races.map((race) => (
              <option key={race} value={race === "Tous" ? "" : race}>
                {race}
              </option>
            ))}
          </select>
        </div>

        {/* Filtre par affiliation */}
        <div>
          <label className="block text-sm font-semibold text-text-muted mb-2">
            Affiliation
          </label>
          <select
            value={localFilters.affiliation}
            onChange={(e) => handleFilterChange("affiliation", e.target.value)}
            className="w-full bg-background-darker border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-db-orange"
          >
            {affiliations.map((affiliation) => (
              <option
                key={affiliation}
                value={affiliation === "Tous" ? "" : affiliation}
              >
                {affiliation}
              </option>
            ))}
          </select>
        </div>

        {/* Filtre par recherche */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-text-muted mb-2">
            Recherche
          </label>
          <input
            type="text"
            placeholder="Rechercher un personnage..."
            value={localFilters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="w-full bg-background-darker border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-db-orange"
          />
        </div>
      </div>

      {/* Boutons de tri */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleFilterChange("sort", "name")}
          className={`px-3 py-1 rounded-lg text-sm font-semibold transition-colors ${
            localFilters.sort === "name"
              ? "bg-db-orange text-white"
              : "bg-background-darker text-text-muted hover:bg-gray-700"
          }`}
        >
          Nom A-Z
        </button>
        <button
          onClick={() => handleFilterChange("sort", "power")}
          className={`px-3 py-1 rounded-lg text-sm font-semibold transition-colors ${
            localFilters.sort === "power"
              ? "bg-db-orange text-white"
              : "bg-background-darker text-text-muted hover:bg-gray-700"
          }`}
        >
          Power Level
        </button>
      </div>
    </div>
  );
};

export default CharacterFilters;
