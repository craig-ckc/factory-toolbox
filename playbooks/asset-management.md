---
name: asset-management
title: Asset management
description: Audit, prepare, and organize images, fonts, and icons for reliable delivery across environments.
category: Design
version: "1.0.0"
order: 30
---

## Objective

Give every asset a known source, an appropriate delivery format, and a stable location in the project.

## When to use

Use for site builds, redesigns, asset migrations, and projects with inconsistent or duplicated media.

## Inputs

- Source files and permission or licensing information.
- The framework's asset conventions and hosting constraints.
- Target aspect ratios, responsive widths, and performance expectations.

## Procedure

1. Inventory assets with their source, owner, intended placement, and any attribution requirements.
2. Select formats based on the content. Keep editable originals where the project stores source artwork and create delivery copies at the needed sizes.
3. Name files by purpose. Keep meaningful alternative text near the interface that uses the asset and mark decorative assets appropriately.
4. Wire assets through the framework's normal import or public asset path. Use responsive sizing and reserve layout space for images.

## Decision rules

- Preserve art direction with separate crops when a single image cannot work at all widths.
- Package fonts according to their license and use the weights and character sets the site requires.
- Ask for a replacement when reuse rights are unclear.

## Verification

Run a production build and check the resulting pages at common viewport sizes. Confirm files load, images retain their intended crop, and attribution travels with the relevant asset.

## Expected output

An organized asset set, updated references, and a record of sources and attribution where required.

## Exceptions

For assets that must remain on a managed service, document the stable delivery URL and how to replace the asset.
