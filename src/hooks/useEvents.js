import { useContext } from "react";
import { EventsContext } from "../components/context/EventsContext";

// If useContext(EventsContext) used outside provider, error message is sent out
export const useEvents = () => {
  const context = useContext(EventsContext);

  if (context === null) {
    throw new Error(`useEvents must be used inside an <EventsProvider>`);
  }

  return context;
};
