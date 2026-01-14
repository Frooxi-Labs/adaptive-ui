# Contributing to Frooxi Labs

Thank you for your interest in the **Adaptive Interface Engine**.

Frooxi Labs is an Engineering Foundry. We treat our open-source primitives as critical infrastructure. As such, we enforce strict architectural standards to maintain the integrity, performance, and type-safety of this library.

This document outlines the protocols for contributing to the core chassis.

---

## 1. Architectural Philosophy

Before writing code, understand the **Three Laws of the Engine**:

1.  **Layout > Decoration**: This library is primarily a *layout engine*. We prioritize structural integrity (Grid, Flex, Spacing) over purely cosmetic features.
2.  **Prop-Driven**: We do not write CSS classes. We write **Props** that compile to classes. If a feature can be implemented via a prop, it should be.
3.  **Zero Runtime**: We do not use `styled-components` or runtime CSS generation. All logic must resolve to static strings compatible with Tailwind's compiler.

---

## 2. Development Standards

### TypeScript Strictness
*   **No `any`**: The usage of `any` is strictly prohibited. Use Generics or explicit Union types.
*   **Interfaces**: All props must be defined in an `interface` that extends `BoxProps` where applicable.
*   **JSDoc**: All public-facing props must have JSDoc comments explaining their CSS mapping.

### Component Design
*   **Polymorphism**: All container components MUST support the `as` prop to allow semantic HTML rendering.
*   **Ref Forwarding**: All components MUST forward refs to the underlying DOM node.

---

## 3. The Workflow

We utilize a standard **Feature Branch** workflow.

1.  **Fork & Clone**: Fork the repository to your workspace.
2.  **Branching**: Create a semantic branch.
    *   `feat/grid-auto-flow`
    *   `fix/z-index-mapping`
    *   `docs/flex-examples`
3.  **Implementation**: Write your code.
4.  **Verification**: Ensure your changes work across all 6 breakpoints (`base` -> `2xl`).
5.  **Commit**: Use Conventional Commits.
    *   `feat: add auto-flow support to Grid`
    *   `fix: resolve overflow-x type mismatch`

---

## 4. Pull Request Protocol

When submitting a PR, your description must include:

1.  **The "Why"**: What architectural problem does this solve?
2.  **The "How"**: Briefly explain the prop-mapping logic used.
3.  **Breaking Changes**: Does this alter existing prop behavior?

**Review Criteria:**
*   Does this increase bundle size continuously?
*   Is the Type Definition strictly accurate?
*   Does it maintain the "Mobile-First" array syntax compatibility?

---

## 5. Code of Conduct

We expect professional conduct from all contributors. Technical disagreements are welcome; personal disrespect is not. We prioritize:
*   **Precision in Communication**
*   **Respect for Engineering Time**
*   **Focus on the Solution**

---

## 6. License Agreement

By contributing to this repository, you agree that your contributions will be licensed under the **Frooxi Labs Public License (Version 1.0)**. You confirm that you have the right to contribute these changes and that they are your own original work.

---

**Frooxi Labs Open Source**
*Building the operating system for the next generation of ventures.*
