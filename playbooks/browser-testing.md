---
name: browser-testing
title: Browser testing
description: Verify critical user flows, keyboard behavior, and responsive states using an available browser.
category: Verification
version: "1.0.0"
order: 50
resources:
  - title: Browser test checklist
    path: ../resources/browser-test-checklist.md
---

## Objective

Establish that the product's primary flows work in a browser and leave enough evidence to reproduce a failure.

## When to use

Use before shipping a new page, after modifying interactions, or when investigating a browser-reported issue.

## Inputs

- A testable URL or the commands needed to start the app.
- The primary flows and expected outcomes.
- Supported browsers, viewport sizes, and test data.

## Procedure

1. Open the normal entry point and verify the page and critical assets load.
2. Complete the primary flow using realistic test input. Check the resulting state, URL, or persisted value where applicable.
3. Exercise keyboard navigation and the relevant empty, loading, error, or recovery states.
4. Repeat the most important steps at representative mobile and desktop widths. Check console and network failures related to the workflow.
5. Record the environment and the shortest reproducible steps for any issue found.

## Decision rules

- Use repeatable automation for stable flows when the environment supports it. Use direct browser inspection when layout, focus, or content needs visual judgment.
- Use test accounts and test records for changes that persist.
- If you cannot access a supported browser, state which coverage is missing.

## Verification

Reproduce reported defects before changing the code, then repeat the same steps after the fix. Confirm the expected outcome through the visible interface.

## Expected output

A summary of flows and states tested, with environment details and reproduction steps for unresolved defects.

## Exceptions

When a service dependency is unavailable, verify the reachable states and identify the blocked portions of the flow.
