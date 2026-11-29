---
name: website-replication
title: Website replication
description: Rebuild a reference website with responsive layouts, matching interactions, and evidence of visual fidelity.
category: Design
version: "1.0.0"
order: 10
resources:
  - title: Reference audit worksheet
    path: ../resources/reference-audit.md
---

## Objective

Turn an approved reference into a maintainable website with the agreed visual fidelity, behavior, and responsive coverage.

## When to use

Use when a design file, owned website, or approved reference defines the target for a rebuild or migration.

## Inputs

- Reference URLs or design frames, with the states and pages in scope.
- The destination repository, design system, and supported viewport range.
- An inventory of assets approved for reuse and the expected interaction behavior.

## Procedure

1. Inventory routes, recurring components, navigation paths, and interactive states. Capture references at representative widths before writing implementation code.
2. Record layout constraints, type, color, spacing, and image crops. Identify reusable components and tokens before building individual pages.
3. Implement the shared shell and recurring sections first. Then build each page and wire its interactions through the intended entry points.
4. Check loading, empty, success, and error states where the reference or requirements specify them. Use approved content and assets from the inventory.

## Decision rules

- Treat the agreed reference as the source for layout and behavior. Record conflicts with the destination system and resolve them before duplicating a pattern.
- If the reference is proprietary and permission to reproduce its design is unavailable, keep the requested functionality and use a distinct visual design.
- If a state has no reference, follow the patterns and accessibility conventions of the destination project.

## Verification

Compare equivalent pages at the same viewport, scroll position, and content state. Walk the primary flows with keyboard and pointer input, and check for overflow, missing assets, and broken links.

## Expected output

A working implementation, a route and state checklist, and a short record of differences that still matter.

## Exceptions

If the reference is inaccessible, use the available captures and identify the pages or states that still need review.
