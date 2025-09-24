'use client'
import { useEffect, useState } from "react";
import { getPayments } from "../utils/fetchPayments";
import type { Payment } from "../utils/type";

const useFetchPayments = () => {
  const [payments, setPayments] = useState<Array<Payment>>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getPayments();
        setPayments(data?.payments || data || []);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { payments, loading, error };
};

export default useFetchPayments;