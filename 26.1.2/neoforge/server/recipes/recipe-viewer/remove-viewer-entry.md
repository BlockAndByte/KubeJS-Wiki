---
title: Remove a recipe viewer entry
topic_id: core.server.remove-viewer-entry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-viewer-entry.example
section: Server scripts
related:
  - core.client.jei-item-entries
  - core.server.remove-viewer-category
  - core.server.remove-viewer-recipes
  - core.server.remove-viewer-entry-completely
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`RecipeViewerEvents.removeEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeEntries` fires. |

`event.remove('minecraft:stick')`

`RecipeViewerEvents.removeEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'fluid'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeEntries` fires. |

`event.remove('minecraft:lava')`

## Examples

```javascript
// Handle RecipeViewerEvents.removeEntries with the callback below.
// Type, viewer callback.
RecipeViewerEvents.removeEntries('item', event => event.remove('minecraft:stick'))
```

## What it does

Sends a filter matching sticks in the standard removal list. The filter leaves gravel alone.

## Fluid example

```javascript
// Handle RecipeViewerEvents.removeEntries with the callback below.
// Type, viewer callback.
RecipeViewerEvents.removeEntries('fluid', event => event.remove('minecraft:lava'))
```

Matches lava and leaves water alone.
