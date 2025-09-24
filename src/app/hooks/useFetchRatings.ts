'use client'
import { useEffect, useState } from "react";
import { getRatings } from "../utils/fetchRatings";
import type { Rating } from "../utils/type";

const useFetchRatings = () => {
  const [ratings, setRatings] = useState<Array<Rating>>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getRatings();
        setRatings(data?.ratings || data || []);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { ratings, loading, error };
};

export default useFetchRatings;