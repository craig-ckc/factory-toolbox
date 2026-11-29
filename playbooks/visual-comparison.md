---
name: visual-comparison
title: Visual comparison
description: Capture comparable screenshots, investigate meaningful differences, and record what changed.
category: Verification
version: "1.0.0"
order: 40
resources:
  - title: Reference audit worksheet
    path: ../resources/reference-audit.md
---

## Objective

Determine how closely an implementation matches its approved reference and produce evidence a reviewer can reproduce.

## When to use

Use during design handoff, visual regression review, or verification of a site rebuild.

## Inputs

- The reference and implementation URLs or captures.
- Agreed viewport sizes, page states, and visual acceptance criteria.

## Procedure

1. Set the same viewport, device scale, theme, page state, and scroll position in both views.
2. Wait for fonts and images to load. Use stable content and pause animation when you control the test environment.
3. Capture overview and component views. Compare them side by side or with an overlay where the available tools support it.
4. Record differences by component and impact. Fix shared causes before addressing isolated differences and capture the affected states again.

## Decision rules

- Separate expected content variation from layout, type, color, and interaction defects.
- Investigate repeated pixel differences as a possible shared spacing or rendering issue.
- Use a documented tolerance when antialiasing or platform font rendering creates minor noise.

## Verification

Confirm each resolved issue with a fresh comparison in the affected state. Recheck the smallest and largest supported layouts after changes to shared styles.

## Expected output

A set of comparable captures and a list of resolved, accepted, or outstanding differences with reproduction details.

## Exceptions

When screenshots are unavailable, record the dimensions and observable behavior you could verify, and identify the visual comparisons still outstanding.
