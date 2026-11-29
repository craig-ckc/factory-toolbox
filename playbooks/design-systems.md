---
name: design-systems
title: Design systems
description: Turn recurring interface patterns into reusable tokens, components, and documented variants.
category: Design
version: "1.0.0"
order: 20
---

## Objective

Create or extend a design system so teams can build consistent interfaces using a shared set of decisions.

## When to use

Use when adding a recurring component, consolidating styles, or translating an established design system into code.

## Inputs

- Representative screens and states.
- Existing tokens, components, and naming conventions.
- Accessibility requirements and supported themes or platforms.

## Procedure

1. Audit repeated patterns and list where they differ in meaning, density, or behavior.
2. Map current color, type, spacing, and elevation values to semantic tokens. Reuse existing tokens when their meaning matches.
3. Define a small component API around real states and variants. Document defaults, keyboard behavior, and when each variant applies.
4. Adopt components in representative screens. Keep migration changes scoped so differences can be reviewed and reversed.

## Decision rules

- Introduce a token when a value represents a recurring design decision with a stable meaning.
- Keep a one-off treatment local until there is a concrete recurring need.
- Create a distinct component when two patterns have different interaction semantics.

## Verification

Review default, focus, disabled, error, and responsive states where applicable. Check contrast, accessible names, and keyboard operation in the screens that use the component.

## Expected output

Updated tokens or components, documented usage, and a small set of representative examples.

## Exceptions

If an existing library is owned elsewhere, document the proposed change and use the smallest compatible extension permitted by the project.
