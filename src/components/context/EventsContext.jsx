import { useEffect, useState, createContext } from "react";
import { toaster } from "../ui/toaster";
import * as api from "../../api";

export const EventsContext = createContext(null);
EventsContext.displayName = "EventsContext";

// Context: controls state functions
export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //Loads events + categories at start
  useEffect(() => {
    let ignore = false;

    const loadData = async () => {
      try {
        const [eventsData, categoriesData] = await Promise.all([
          api.getEvents(),
          api.getCategories(),
        ]);

        if (!ignore) {
          setEvents(eventsData);
          setCategories(categoriesData);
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

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  // Requests return new / updated / deleted event on success + pops successful toast notification up
  // Requests return nothing on fail + pops error toast notification up
  const addEvent = async (eventData) => {
    try {
      const newEvent = await api.createEvent(eventData);
      setEvents((previous) => [...previous, newEvent]);
      toaster.create({
        title: "Event added",
        description: `"${newEvent.title}" was created successfully.`,
        type: "success",
      });
      return newEvent;
    } catch (err) {
      toaster.create({
        title: "Could not add event",
        description: err.message,
        type: "error",
      });
      return null;
    }
  };

  const updateEvent = async (id, eventData) => {
    try {
      const updatedEvent = await api.updateEvent(id, eventData);
      setEvents((previous) =>
        previous.map((event) =>
          String(event.id) === String(id) ? updatedEvent : event,
        ),
      );
      toaster.create({
        title: "Event updated",
        description: `"${updatedEvent.title}" was saved.`,
        type: "success",
      });
      return updatedEvent;
    } catch (err) {
      toaster.create({
        title: "Could not update event",
        description: err.message,
        type: "error",
      });
      return null;
    }
  };

  const deleteEvent = async (id) => {
    try {
      await api.deleteEvent(id);
      setEvents((previous) =>
        previous.filter((event) => String(event.id) !== String(id)),
      );
      toaster.create({
        title: "Event deleted",
        description: "The event was removed",
        type: "success",
      });
      return true;
    } catch (err) {
      toaster.create({
        title: "Could not delete event",
        description: err.message,
        type: "error",
      });
      return false;
    }
  };

  return (
    <EventsContext.Provider
      value={{
        events,
        categories,
        loading,
        error,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
};
