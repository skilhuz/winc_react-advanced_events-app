# React Advacned: Winc Events App

This project is the final assignment for the React Advanced module from Winc Academy. It is built with (obviously) React, Vite, React Router, and React Hook Form. It uses Chakra UI version 3.27.0 for visual components and theming structure and runs the events data through a JSON backend server.

With Winc Events you can add events on the events page, while on the event page itself you can edit or delete the event. The card colors will automatically shuffle depending on whether you add or subtract, so there is no need to manually pick which card gets which color. I also adjusted the default configurations for global font family headings and body.

This was not really a requirement for the project but more of a personal challenge to experiment with customizing default configurations of Chakra UI and to give the website a bit more personality instead of completely relying on Chakra's default design tokens. The colors are adjusted for Light & Dark mode. The user can switch between Light & Dark mode by clicking the moon/sun icon.

CategoryId badges are purposely designed as pill badges to keep them visually separate from looking like the event button(s). The Add Event button stands out with a vibrant purple in both Light & Dark mode as it is a key component to the functionality of the app.

There were a lot of hurdles and re-reviewing material to better understand how to get past bugs or remembering how to do something correctly, and this is definitely a project I want to refactor the more confident I become with React. Maybe even try refactoring this with Astro or a different framework instead of React. But that's thinking too far ahead.

Full transparency: AI has been used only as a debugging tool with the exception of dateTime.js in which I sought help to figure out how to set up (ISO) date and time settings that converts months to string to display months as text on event cards when they are added/edited. This introduced me to pad/padStart, formatting dates/time, date(), and .toLocaleString() which were only briefly/not actively taught in JS FED/ADV modules. The prompt did not use code from my own project and from its example I tried to rework it to best suit this project.

---
## Live Demo deployed with Vercel

You can view a live demo of the project here: https://wincreact-advancedevents-app.vercel.app/
If you do not see the events, try refreshing your browser. 

---

## Run Winc Events App

Winc Events App uses JSON-server for the backend. To run the correct server, use live local port 3000.

## Install localhost:3000 in the terminal

`json-server --watch backend_data/events.json --port 3000`

Then run commands:

`npm run server`

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

They are added to the files but need to be installed. To install simply run commands:

`npm install`

Followed by

`npm run dev`

---

## Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
