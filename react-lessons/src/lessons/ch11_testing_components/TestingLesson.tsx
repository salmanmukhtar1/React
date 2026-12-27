// =====================================
// TESTING REACT COMPONENTS
// =====================================

// WHAT YOU WILL LEARN
// - How to test a component like a user
// - How to test a hook and a reducer
// - What to test and what not
//
// WHAT IS IT?
// React Testing Library renders a component in a fake browser (jsdom). You find elements by label and
// role, click and type, and check what the user sees. The basics of Vitest are in JavaScript ch48.
// Read LoginForm.tsx, then LoginForm.test.tsx, then logic.test.tsx.
//
// HOW IT WORKS
// getBy...     must be there now, or the test fails
// queryBy...   gives null when it is not there. Use it for "is NOT on the page".
// findBy...    waits until it appears. Use it after async work.
//
// WHY IT MATTERS
// "The more your tests resemble the way your software is used, the more confidence they can give you."
// This is the idea of the library. If you change useState to useReducer, a good test stays green.
//
// HOW TO RUN: npm test

import LoginForm from "./LoginForm";

function TestingLesson() {
  return (
    <section className="demo">
      <h2>The component that we test</h2>
      <LoginForm onLogin={() => new Promise((resolve) => setTimeout(resolve, 800))} />
      <p>
        Run <code>npm test</code> in the terminal to see the tests.
      </p>
    </section>
  );
}

export default TestingLesson;

// =====================================
// WHAT TO TEST
// =====================================

// Yes: what the user sees and does, error and empty states, difficult logic, every bug you have fixed.
// No: the name of a state variable, CSS classes, that React itself works.
// Need a provider (store, router)? Write one renderWithProviders() helper.
// Need an API? Mock the network with MSW (Mock Service Worker), so your real fetch code runs.
// jsdom has no layout. Sizes, scroll and real focus problems need Playwright (JavaScript ch49).

// =====================================
// EXPECTED RESULT
// =====================================

// npm test shows 6 green tests in two files. In the browser the login form fails or works in the same way
// as in the tests.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - container.querySelector(".btn"). Use getByRole. If you cannot find it by role, a screen reader
//   cannot find it either.
// - Forgetting await before user.click(...).
// - "not wrapped in act(...)": something changed after your test was finished. Wait for it with findBy.
// - Big snapshot tests. Everybody updates them without reading.
// - Debugging: screen.debug() prints the HTML. screen.logTestingPlaygroundURL() helps to find a query.

// =====================================
// EXERCISES
// =====================================

// 1. Test that the button says "Please wait..." while sending. Hint: a promise that never ends.
// 2. Write a test for ErrorBoundary (ch7).
// 3. TDD: add a password field. Write the test first.

// =====================================
// CHECKLIST
// =====================================

// [ ] I find elements by role and label
// [ ] I know when to use getBy, queryBy and findBy
// [ ] I test behavior, not details inside
