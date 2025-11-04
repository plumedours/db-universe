import { useEffect, useRef, useState, useCallback } from "react";
import { useLang, useI18n } from "../i18n";
import { getCharacters } from "../services/localDb";
import { Link } from "react-router-dom";

export default function Characters() {
  const { lang } = useLang();

  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(24);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const { t } = useI18n();

  const sentinelRef = useRef(null);
  const observerRef = useRef(null);

  // Garde-fou et déduplication
  const isLoadingRef = useRef(false);
  const seenIdsRef = useRef(new Set());

  const loadPage = useCallback(
    async (p, isReset = false) => {
      if (isLoadingRef.current) return;
      if (!hasMore && !isReset) return;

      isLoadingRef.current = true;
      setLoading(true);
      try {
        const res = await getCharacters(p, limit, lang);
        const items = res?.data || [];

        // déduplication via Set
        const fresh = [];
        for (const it of items) {
          if (!seenIdsRef.current.has(it.id)) {
            seenIdsRef.current.add(it.id);
            fresh.push(it);
          }
        }

        setCharacters((prev) => (isReset ? fresh : [...prev, ...fresh]));
        if (items.length < limit) setHasMore(false);
      } finally {
        setLoading(false);
        isLoadingRef.current = false;
      }
    },
    [hasMore, limit, lang]
  );

  // Reset complet quand la langue change, puis (re)charge la page 1
  useEffect(() => {
    setCharacters([]);
    setPage(1);
    setHasMore(true);
    seenIdsRef.current = new Set();
    // on lance explicitement la page 1
    loadPage(1, true);
  }, [lang, loadPage]);

  // IntersectionObserver pour charger la suite
  useEffect(() => {
    if (!sentinelRef.current) return;

    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !isLoadingRef.current && hasMore) {
          const next = page + 1;
          setPage(next);
          loadPage(next);
        }
      },
      { rootMargin: "200px" }
    );

    observerRef.current.observe(sentinelRef.current);
    return () => observerRef.current && observerRef.current.disconnect();
  }, [page, hasMore, loadPage]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="font-orbitron text-3xl mb-6">
        {" "}
        {t("characters_title")}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
        {characters.map((c) => (
          <Link
            key={c.id} // suffisant car on déduplique ; sinon `${lang}-${c.id}`
            to={`/characters/${c.id}`}
            className="bg-gray-800 rounded-xl p-3 hover:scale-105 transition focus:outline-none focus:ring-2 focus:ring-db-orange"
            aria-label={`Voir la fiche de ${c.name}`}
          >
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-900">
              {c.image && (
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
            <h3 className="mt-3 font-rajdhani text-lg">{c.name}</h3>
            <p className="text-sm text-gray-400">
              {c.race} • {c.affiliation}
            </p>
          </Link>
        ))}
      </div>

      {/* Sentinelle */}
      <div ref={sentinelRef} className="h-10 w-full" />

      {/* État */}
      <div className="flex items-center justify-center gap-4 py-6">
        {loading && <span className="text-gray-300 text-sm">{t("loading_label")}</span>}
        {!loading && !hasMore && (
          <span className="text-gray-400 text-sm">Tout est chargé ✅</span>
        )}
      </div>
    </div>
  );
}
