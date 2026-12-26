---
title: Add a recipe viewer entry
topic_id: core.server.add-viewer-entry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-viewer-entry.example
section: Server scripts
related:
  - core.client.jei-information
  - core.server.viewer-information
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`RecipeViewerEvents.addEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Viewer entry type to work with, such as items or fluids. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.addEntries` fires. |

`event.add(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `['minecraft:diamond_hoe']` | Entry to add to the current collection. |

`Fluid.of(id, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Fluid to put in the stack. |
| `amount` | `1000` | Volume in millibuckets. |

## Examples

```javascript
// Handle RecipeViewerEvents.addEntries with the callback below.
// Type, viewer callback.
RecipeViewerEvents.addEntries('item', event => event.add(['minecraft:diamond_hoe']))
```

## What it does

Adds a diamond hoe stack to the list sent to the recipe viewer. The viewer decides how to handle an item already in its list.

## Fluid example

```javascript
// Handle RecipeViewerEvents.addEntries with the callback below.
// RecipeViewerEvents.addEntries: type, viewer callback. Fluid.of: fluid ID, amount in mB.
RecipeViewerEvents.addEntries('fluid', event => event.add([Fluid.of('minecraft:water', 1000)]))
```

Adds one bucket (1,000 mB) of water to the viewer data.
