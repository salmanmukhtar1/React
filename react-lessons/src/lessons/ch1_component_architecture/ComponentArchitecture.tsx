// =====================================
// COMPONENT ARCHITECTURE
// =====================================

// WHAT YOU WILL LEARN
// - How to split a page into components
// - Composition with children and slots
// - Controlled and uncontrolled components, compound components
//
// WHAT IS IT?
// A component is a function that takes props and returns UI. Component architecture is the decision:
// which components do I need, what does each one know, and how do they talk to each other?
//
// HOW IT WORKS
// Data goes DOWN with props. Events go UP with functions. A component should have one job.
// Split a component when: it is used in two places, it has two jobs, or you cannot understand it
// in one minute. Do not split only because it has 80 lines.
//
// WHY IT MATTERS
// A Card with 14 props (showIcon, isBig, hasFooter...) is the start of every messy codebase.
// Composition solves this without new props.

import { createContext, use, useId, useState } from "react";
import type { ReactNode } from "react";

// =====================================
// 1. COMPOSITION
// =====================================

interface CardProps {
  title: string;
  actions?: ReactNode; // a "slot": the parent decides what is inside
  children: ReactNode;
}

function Card({ title, actions, children }: CardProps) {
  return (
    <section className="demo">
      <h2>{title}</h2>
      {children}
      {actions && <footer>{actions}</footer>}
    </section>
  );
}

// =====================================
// 2. CONTROLLED OR UNCONTROLLED
// =====================================

// Controlled: the parent owns the value. Two inputs can always show the same thing.
function NameInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label>
      {label} <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

// Uncontrolled: the browser owns the value. You read it at the end. Less code for simple forms.
function CityForm({ onSave }: { onSave: (city: string) => void }) {
  return (
    <form action={(data) => onSave(String(data.get("city")))}>
      <label>
        City <input name="city" required />
      </label>
      <button type="submit">Save</button>
    </form>
  );
}

// =====================================
// 3. COMPOUND COMPONENTS
// =====================================

// Parts that work together and share state with context: <Tabs><Tab /><Tab /></Tabs>
const TabsContext = createContext<{ open: string; setOpen: (name: string) => void; id: string } | null>(null);

function useTabs() {
  const tabs = use(TabsContext);
  if (!tabs) throw new Error("Tab must be inside Tabs");
  return tabs;
}

function Tabs({ start, children }: { start: string; children: ReactNode }) {
  const [open, setOpen] = useState(start);
  return <TabsContext value={{ open, setOpen, id: useId() }}>{children}</TabsContext>;
}

function TabButton({ name }: { name: string }) {
  const { open, setOpen, id } = useTabs();
  return (
    <button aria-expanded={open === name} aria-controls={`${id}-${name}`} onClick={() => setOpen(name)}>
      {name}
    </button>
  );
}

function TabPanel({ name, children }: { name: string; children: ReactNode }) {
  const { open, id } = useTabs();
  return (
    <div id={`${id}-${name}`} hidden={open !== name}>
      {children}
    </div>
  );
}

// =====================================
// THE LESSON PAGE
// =====================================

function ComponentArchitecture() {
  const [name, setName] = useState("Salman");
  const [city, setCity] = useState("");

  return (
    <>
      <Card title="Composition" actions={<button onClick={() => setName("")}>Clear the name</button>}>
        <p>Hello {name || "stranger"}</p>
      </Card>

      <Card title="Controlled: two inputs, one state">
        <NameInput label="Name" value={name} onChange={setName} />
        <NameInput label="Same name" value={name} onChange={setName} />
      </Card>

      <Card title="Uncontrolled: read it when you save">
        <CityForm onSave={setCity} />
        <p role="status">{city && `Saved: ${city}`}</p>
      </Card>

      <Card title="Compound components">
        <Tabs start="Info">
          <TabButton name="Info" />
          <TabButton name="Stats" />
          <TabPanel name="Info">Town Football Club, since 1990</TabPanel>
          <TabPanel name="Stats">12 wins, 3 losses</TabPanel>
        </Tabs>
      </Card>
    </>
  );
}

export default ComponentArchitecture;

// =====================================
// SERVER COMPONENTS
// =====================================

// In frameworks like Next.js a component can also run only on the server. It can read a database, and
// its JavaScript is never sent to the browser. Everything in this folder is a Client Component.
// You will see both in nextjs-lessons.

// =====================================
// EXPECTED RESULT
// =====================================

// - Write a name: the card says "Hello" with your name at once, because the input is controlled.
// - The city is only read when you click Save.
// - In the compound component only one part is open at a time.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Writing a component inside another component. It is a NEW component in every render, so its state
//   is lost. Always write it outside.
// - Passing a prop through five components that do not need it (prop drilling). Try children first,
//   then context (ch4).
// - Changing props: props.items.push(...). Props are read only.
// - Debugging: the "Components" tab of React Developer Tools shows props and state of every component.

// =====================================
// EXERCISES
// =====================================

// 1. Add a third tab with a list of players.
// 2. Take the student registration form (ai_projects in the JavaScript repository) and draw its
//    component tree on paper.
// 3. Remove <Tabs> around a TabButton. What does the error boundary show?

// =====================================
// CHECKLIST
// =====================================

// [ ] I can use children and slots instead of many props
// [ ] I can explain controlled and uncontrolled
// [ ] I never write a component inside a component
