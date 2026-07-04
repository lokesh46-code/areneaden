import { useState, useEffect } from "react";
import { subscribeToCmsSection } from "../lib/cms";

/** Subscribe to a Firestore CMS section. Falls back to defaultData if document doesn't exist yet. */
export function useCmsSection<T>(section: string, defaultData: T): { data: T; loading: boolean } {
  const [data, setData] = useState<T>(defaultData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToCmsSection<T>(section, (d) => {
      if (d) setData(d);
      setLoading(false);
    });
    return unsub;
  }, [section]);

  return { data, loading };
}
