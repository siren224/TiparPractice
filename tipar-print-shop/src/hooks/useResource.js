import { useState, useEffect, useCallback } from "react";

export default function useResource(fetcher) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetcher()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [attempt, fetcher]);

  const reload = useCallback(() => setAttempt((a) => a + 1), []);
  return { data, setData, loading, error, reload };
}
