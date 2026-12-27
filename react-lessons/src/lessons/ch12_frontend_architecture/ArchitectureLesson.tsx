// =====================================
// FRONT-END ARCHITECTURE
// =====================================

// WHAT YOU WILL LEARN
// - Separation of concerns and feature folders
// - Rules for dependencies between parts
// - Clean code, refactoring and the most common patterns
//
// WHAT IS IT?
// Architecture is the set of decisions that are expensive to change later: how you split the code, who
// may import whom, where state and errors live. This folder contains a small example. Read it in this
// order: teams.model.ts, teams.api.ts, useTeams.ts, TeamTable.tsx, index.ts, shared/errors.ts.
//
// HOW IT WORKS: SEPARATION OF CONCERNS
// Model   rules and calculations     no React, no network
// API     talk to the backend        translates foreign names into our names
// Hook    connects them              state, loading, errors
// UI      shows it                   no calculations, no fetch
// A question to test it: "If the backend renames a field, how many files change?" Here: one.
//
// WHY IT MATTERS
// Good architecture means that a normal change is a small change, also in two years.

import { TeamTable } from "./features/teams";

function ArchitectureLesson() {
  return (
    <section className="demo">
      <h2>A feature with four layers</h2>
      <TeamTable />
    </section>
  );
}

export default ArchitectureLesson;

// =====================================
// 1. FOLDERS: BY TYPE OR BY FEATURE
// =====================================

// By type (fine for small apps)        By feature (scales better)
// components/                          app/          start, routes, providers, store
// hooks/                               features/
// services/                              teams/      UI, hook, API, model, tests, index.ts
// utils/                                 login/
// To change "teams" you open           shared/       ui/, errors.ts, api client
// four folders.                        Delete a feature = delete one folder.

// =====================================
// 2. THE DEPENDENCY RULE
// =====================================

// app -> features -> shared       allowed: from left to right only
// - shared never imports a feature.
// - A feature imports another feature only through its index.ts, or better: app combines them.
// - The model never imports React.
// - No circles. ESLint can check it (no-restricted-imports or eslint-plugin-import).
// The same thinking helps with npm packages: put a library that you may replace (dates, charts,
// analytics) behind one own file.

// =====================================
// 3. STATE AND ERRORS
// =====================================

// State: close to its use, server state in a query library, one source of truth (ch8).
// Errors: 1. The API layer throws typed errors.
//         2. One function translates them for the user (getUserMessage).
//         3. Error boundaries catch the rest, one per page and one per important widget (ch7).
//         4. A reporter sends unknown errors to your tracking (JavaScript ch59).

// =====================================
// 4. REUSABLE COMPONENTS AND THE DESIGN SYSTEM
// =====================================

// shared/ui contains Button, Input, Dialog: no business words, tokens only (CSS ch21).
// Rule of three: write it, copy it once, and make it shared the THIRD time. Too early is as bad as too
// late: a wrong shared component with 15 options is harder to fix than a copy.

// =====================================
// 5. COMMON PATTERNS
// =====================================

// Adapter       change a foreign shape into ours                 toTeam()
// Facade        one simple door for something complex            api client, index.ts
// Observer      "tell me when it changes"                        events, stores, subscribe
// Strategy      choose a function at runtime                     sort by name or points
// Provider      give a value to a tree                           context
// Container and presentational   logic outside, UI inside        today mostly a custom hook
// Know them to talk about code. Do not force them into every file.

// =====================================
// 6. CLEAN CODE
// =====================================

// - Names say the meaning: isPaid, not flag2.
// - A function does one thing. If you need "and" to describe it, split it.
// - Return early instead of five nested ifs.
// - No magic numbers: const POINTS_FOR_WIN = 3.
// - Delete dead code. Git remembers it.
// - Simple first (KISS), and nothing for a future that may never come (YAGNI).

// =====================================
// 7. REFACTORING
// =====================================

// Refactoring = change the structure, NOT the behavior.
// 1. Be sure that tests exist. If not, write them for what it does today.
// 2. One small step: rename, extract a function, move a file.
// 3. Run the tests, commit, next step.
// Never mix a refactoring with a new feature in one pull request.
// Signs that you need it (code smells): the same change in many files, a component with 400 lines,
// a prop that goes through five levels, a comment that explains a strange name.

// =====================================
// EXPECTED RESULT
// =====================================

// - Load the teams shows a table, with the team that has the most points first.
// - Load with an error shows "Our server has a problem", and not a technical text.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Copying the architecture of a big company for an app with three pages.
// - A folder "utils" with 60 functions that nobody knows.
// - A long discussion about folders, but no rule about who may import whom.
// - Debugging: change one business rule and count the files you touch. That number is the quality
//   of your architecture.

// =====================================
// EXERCISES
// =====================================

// 1. Add a feature "players" with the same four layers.
// 2. Change POINTS for a win from 3 to 2. Where? Then write a test for sortByPoints.
// 3. Draw visa-app-redux as boxes and arrows. Which arrow would you change, and why?

// =====================================
// CHECKLIST
// =====================================

// [ ] I can separate model, API, hook and UI
// [ ] I can explain the dependency rule
// [ ] I refactor in small steps with tests
