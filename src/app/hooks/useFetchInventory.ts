'use client'
import { useEffect, useState } from "react";
import { getInventory } from "../utils/fetchInventory";
import type { Product } from "../utils/type";

const useFetchInventory = () => {
  const [inventory, setInventory] = useState<Array<Product>>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getInventory();
        setInventory(data?.inventory || data || []);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { inventory, loading, error };
};

export default useFetchInventory;