import React from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import ReactDOM from "react-dom/client";
import { EventPage } from "./pages/EventPage";
import { EventsPage } from "./pages/EventsPage";
import { Provider } from "./components/ui/provider";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Root } from "./components/Root";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { EventsProvider } from "./components/context/EventsContext";
import { AboutPage } from "./pages/AboutPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <EventsPage />,
        // loader: postListLoader,
      },
      {
        path: "/event/:eventId",
        element: <EventPage />,
        // loader: postLoader,
        // action: addComment,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider>
      <ErrorBoundary>
        <EventsProvider>
          <RouterProvider router={router} />
        </EventsProvider>
      </ErrorBoundary>
    </Provider>
  </React.StrictMode>,
);
