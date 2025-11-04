export type Lang = "fr" | "en";

type LocalText = { fr?: string; en?: string } | string | null | undefined;
const pick = (v: LocalText, lang: Lang): string => {
  if (!v) return "";
  if (typeof v === "string") return v;
  return v[lang] ?? v.fr ?? v.en ?? "";
};

let _charactersRaw: any[] | null = null;
let _planetsRaw: any[] | null = null;

async function loadCharactersRaw() {
  if (_charactersRaw) return _charactersRaw;
  const res = await fetch("/data/characters.json");
  const json = await res.json();
  _charactersRaw = Array.isArray(json) ? json : json.items ?? [];
  return _charactersRaw;
}

async function loadPlanetsRaw() {
  if (_planetsRaw) return _planetsRaw;
  const res = await fetch("/data/planets.json");
  const json = await res.json();
  _planetsRaw = Array.isArray(json) ? json : json.items ?? [];
  return _planetsRaw;
}

const mapCharacter = (raw: any, lang: Lang) => ({
  id: raw.id,
  name: pick(raw.name, lang),
  ki: raw.ki ?? "",
  maxKi: raw.maxKi ?? "",
  race: pick(raw.race, lang),
  gender: pick(raw.gender, lang),
  description: pick(raw.description, lang),
  image: raw.image ?? "",
  affiliation: pick(raw.affiliation, lang),
  originPlanet: raw.originPlanet
    ? {
        id: raw.originPlanet.id,
        name: pick(raw.originPlanet.name, lang),
        isDestroyed: !!raw.originPlanet.isDestroyed,
        description: pick(raw.originPlanet.description, lang),
        image: raw.originPlanet.image ?? "",
      }
    : null,
});

const mapPlanet = (raw: any, lang: Lang) => ({
  id: raw.id,
  name: pick(raw.name, lang),
  isDestroyed: !!raw.isDestroyed,
  description: pick(raw.description, lang),
  image: raw.image ?? "",
});

export async function getCharacters(page = 1, limit = 24, lang: Lang) {
  const all = await loadCharactersRaw();
  const start = (page - 1) * limit;
  const slice = all
    .slice(start, start + limit)
    .map((c) => mapCharacter(c, lang));
  return { data: slice, total: all.length };
}

export async function getCharacter(id: number, lang: Lang) {
  const all = await loadCharactersRaw();
  const raw = all.find((c: any) => c.id == id);
  return { data: raw ? mapCharacter(raw, lang) : null };
}

export async function getPlanets(lang: Lang) {
  const all = await loadPlanetsRaw();
  return { data: all.map((p) => mapPlanet(p, lang)), total: all.length };
}
