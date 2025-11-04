import { useState, useEffect } from "react";
import { api } from "../services/dragonBallAPI";

export const useCharacters = (page = 1, filters = {}) => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        const response = await api.getCharacters(page, 20);

        if (response.data) {
          if (page === 1) {
            setCharacters(response.data);
          } else {
            setCharacters((prev) => [...prev, ...response.data]);
          }

          setHasMore(response.data.length === 20);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [page]);

  return { characters, loading, error, hasMore };
};
