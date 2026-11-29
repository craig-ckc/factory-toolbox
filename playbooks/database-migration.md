---
name: database-migration
title: Database migration
description: Plan and verify a schema or data change with compatibility, repeatability, and a recovery path.
category: Development
version: "1.0.0"
order: 60
---

## Objective

Deliver a schema or data migration that preserves existing data and remains consistent if interrupted or retried.

## When to use

Use when changing persisted schemas, backfilling records, or moving data between representations.

## Inputs

- The current schema, affected callers, and expected data volume.
- The migration tooling and a representative test database.
- The deployment order, backup or recovery options, and acceptable operational limits.

## Procedure

1. Inventory reads and writes affected by the change. Define invariants and identify concurrent operations that could conflict with the migration.
2. Choose a compatible deployment sequence. For breaking changes, add the new shape, backfill and validate it, switch callers, then remove the old shape in a later release.
3. Use transactions or resumable batches according to the database and expected load. Design each batch so it can be retried safely.
4. Test against representative data. Measure run time, inspect locks and errors, and rehearse the recovery steps before scheduling the migration.

## Decision rules

- Defer destructive cleanup until the new path is verified and the old version is no longer serving traffic.
- Preserve the ability to roll the application back independently when both schema versions must coexist.
- Pause and investigate if operational metrics exceed the agreed limits.

## Verification

Validate row counts and key invariants before and after the migration. Run the application flows that read and write the changed data, and verify retry behavior.

## Expected output

Versioned migration files, the deployment sequence, validation results, and documented recovery steps.

## Exceptions

If a representative staging database is unavailable, use a sanitized fixture and document the production-scale checks that remain.
