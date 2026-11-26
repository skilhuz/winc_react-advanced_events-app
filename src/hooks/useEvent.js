import { useEffect, useState } from "react";
import { getEvent } from "../api";

//Fetches one event, re-fetches when eventID changes
export const useEvent = (eventId) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    //Resets state first to not show previous event while loading
    setEvent(null);
    setError(null);
    setLoading(true);

    const loadEvent = async () => {
      try {
        const data = await getEvent(eventId);
        if (!ignore) {
          setEvent(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadEvent();

    return () => {
      ignore = true;
    };
  }, [eventId]);

  // setEvent returns, page shows edits after saving
  return { event, setEvent, loading, error };
};
