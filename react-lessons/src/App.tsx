import { lazy, Suspense, useSyncExternalStore } from "react";
import ErrorBoundary from "./lessons/ch7_suspense_error_boundaries/ErrorBoundary";

// Every lesson is its own file in the build and is loaded only when you open it (see ch7)
const lessons = [
  { id: "ch1", title: "Component Architecture", Page: lazy(() => import("./lessons/ch1_component_architecture/ComponentArchitecture")) },
  { id: "ch2", title: "State, Effects and Refs", Page: lazy(() => import("./lessons/ch2_state_effects_refs/StateEffectsRefs")) },
  { id: "ch3", title: "Custom Hooks", Page: lazy(() => import("./lessons/ch3_custom_hooks/CustomHooks")) },
  { id: "ch4", title: "Context and useReducer", Page: lazy(() => import("./lessons/ch4_context_reducer/ContextReducer")) },
  { id: "ch5", title: "Reconciliation and Identity", Page: lazy(() => import("./lessons/ch5_reconciliation_identity/Reconciliation")) },
  { id: "ch6", title: "Performance and Concurrent Features", Page: lazy(() => import("./lessons/ch6_performance_transitions/Performance")) },
  { id: "ch7", title: "Suspense and Error Boundaries", Page: lazy(() => import("./lessons/ch7_suspense_error_boundaries/SuspenseLesson")) },
  { id: "ch8", title: "State Architecture", Page: lazy(() => import("./lessons/ch8_state_architecture/StateArchitecture")) },
  { id: "ch9", title: "Redux Toolkit", Page: lazy(() => import("./lessons/ch9_redux_toolkit/ReduxLesson")) },
  { id: "ch10", title: "RTK Query", Page: lazy(() => import("./lessons/ch10_rtk_query/RtkQueryLesson")) },
  { id: "ch11", title: "Testing Components", Page: lazy(() => import("./lessons/ch11_testing_components/TestingLesson")) },
  { id: "ch12", title: "Front-End Architecture", Page: lazy(() => import("./lessons/ch12_frontend_architecture/ArchitectureLesson")) },
];

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function App() {
  // the part after # in the address decides which lesson we see
  const id = useSyncExternalStore(subscribe, () => window.location.hash.slice(1)) || "ch1";
  const lesson = lessons.find((item) => item.id === id) ?? lessons[0];

  return (
    <div className="layout">
      <nav className="menu" aria-label="Lessons">
        {lessons.map((item) => (
          <a key={item.id} href={`#${item.id}`} aria-current={item === lesson ? "page" : undefined}>
            {item.id}. {item.title}
          </a>
        ))}
      </nav>
      <main>
        <h1>Let's learn about {lesson.title}</h1>
        <ErrorBoundary key={lesson.id}>
          <Suspense fallback={<p role="status">Loading the lesson...</p>}>
            <lesson.Page />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
