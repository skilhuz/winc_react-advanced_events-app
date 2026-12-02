// Communications with the JSON server work with this file
// Added vite api url to connect Vercel livedemo with backend on Render (learned in the backend module)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Sends request and throws error with non-OK status
const request = async (path, options) => {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`Server responded with status ${response.status}`);
  }
  return response;
};

const jsonOptions = (method, body) => ({
  method,
  headers: { "Content-type": "application/json" },
  body: JSON.stringify(body),
});

export const getEvents = async () => (await request("/events")).json();

export const getEvent = async (id) => (await request(`/events/${id}`)).json();

//Converts json string ids to numbers to compare events categoryIds with ===
export const getCategories = async () => {
  const categories = await (await request("/categories")).json();
  return categories.map((category) => ({
    ...category,
    id: Number(category.id),
  }));
};

export const createEvent = async (event) =>
  (await request("/events", jsonOptions("POST", event))).json();

export const updateEvent = async (id, event) =>
  (await request(`/events/${id}`, jsonOptions("PUT", event))).json();

export const deleteEvent = async (id) => {
  await request(`/events/${id}`, { method: "DELETE" });
};
