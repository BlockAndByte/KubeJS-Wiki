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
| `target` | `'item'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.addEntries` fires. |

`event.add(['minecraft:diamond_hoe'])`

`RecipeViewerEvents.addEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'fluid'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.addEntries` fires. |

`event.add([Fluid.of('minecraft:water', 1000)])`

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
