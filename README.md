# React Projects

This repository is where I've been working with React through a few different applications and smaller exercises. The projects cover components, routing, and managing application state. There are also two apps with lessons about modern React and Next.js.

## The visa applications

### `visa-app-redux`

A visa application interface with centralized state management using Redux.

[View the live Global Visa Portal](https://visa-app-redux.vercel.app/)

<img width="475" height="502" alt="Global Visa Portal application preview" src="https://github.com/user-attachments/assets/df961b7b-5119-46c9-a514-6730cd7788fb" />

### Other projects

- `visa-app/` — a multi-page visa application interface using React Router and component state.
- `Salman-react-app/` — practice with React components and hooks.
- `practice/my-project/` — smaller exercises with JSX, props, state, and events.

## Lessons

### `react-lessons`

One Vite and TypeScript app with twelve lessons in `src/lessons/`. Choose a lesson in the menu and read its code next to it:

1. Component architecture
2. State, effects, refs, and the rules of hooks
3. Custom hooks
4. Context and useReducer
5. Rendering, reconciliation, and component identity
6. Performance, transitions, and profiling
7. Suspense, lazy loading, and error boundaries
8. State architecture
9. Redux Toolkit
10. Server state with RTK Query
11. Testing components
12. Front-end architecture

### `nextjs-lessons`

Next.js with the App Router: routing and layouts, Server and Client Components, rendering strategies, Server Actions, Route Handlers, metadata, and deployment. Start with `app/page.tsx`. It says in which order to read the files.

## How a lesson works

The lessons have the same steps: what you will learn, an explanation, examples, the expected result, common mistakes, exercises, and a checklist. The checklists are empty on purpose. Tick a point only when you can really do it.

## Running a project

You'll need Node.js and npm. The older projects need version 18 or later, the two lesson apps need 22.13 or later.

For example, to run the Redux visa app:

```bash
cd visa-app-redux
npm install
npm run dev
```

Run the commands from the folder for the project you want to work on. Each project has its own dependencies and scripts. In `react-lessons`, `npm test` runs the component tests.
