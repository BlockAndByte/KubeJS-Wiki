---
title: Change fluid entries in JEI
topic_id: core.client.jei-fluids
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-fluids.example
section: Client scripts
related:
  - core.client.jei-information
  - core.server.viewer-information
  - core.server.viewer-subtypes
  - core.client.jei-item-subtypes
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

With JEI installed, select fluid entries separately from item stacks. These examples use core KubeJS without the KubeJEI addon.

## Syntax

`RecipeViewerEvents.addEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'fluid'` | Viewer entry type to work with, such as items or fluids. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.addEntries` fires. |

`Fluid.of(id, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Fluid to put in the stack. |
| `amount` | `250` | Volume in millibuckets. |

`event.add([Fluid.of('minecraft:water', 250)])` Fluid ID, amount in mB.

## Example

```javascript
// Add a measured volume of water
// Type, viewer callback.
RecipeViewerEvents.addEntries('fluid', event => {
	// Add 250 millibuckets
	// Fluid ID, amount in mB.
	event.add([Fluid.of('minecraft:water', 250)])
})
// Hide the lava entry
// Type, viewer callback.
RecipeViewerEvents.removeEntries('fluid', event => {
	// Select lava
	event.remove('minecraft:lava')
})
```

## What it does

JEI lists a 250 mB water entry and hides lava.

## Issues

> In separate fluid subtype checks, both `register` and `useComponents` for water raised a `ClassCastException` when a list was treated as a `FluidStack`. The entry events above worked.
