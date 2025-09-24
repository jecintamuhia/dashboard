'use client'
import { useEffect, useState } from "react";
import { getOrders } from "../utils/fetchOrders";
import type { Order } from "../utils/type";

const useFetchOrders = () => {
  const [orders, setOrders] = useState<Array<Order>>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getOrders();
        setOrders(data?.orders || data || []);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { orders, loading, error };
};

export default useFetchOrders;