---
title: Request complete entry removal
topic_id: core.server.remove-viewer-entry-completely
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-viewer-entry-completely.example
section: Server scripts
related:
  - core.server.remove-viewer-entry
  - core.server.remove-viewer-recipes
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`RecipeViewerEvents.removeEntriesCompletely(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeEntriesCompletely` fires. |

`event.remove('minecraft:gravel')`

`RecipeViewerEvents.removeEntriesCompletely(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'fluid'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeEntriesCompletely` fires. |

`event.remove('minecraft:water')`

## Examples

```javascript
// Handle RecipeViewerEvents.removeEntriesCompletely with the callback below.
// Type, viewer callback.
RecipeViewerEvents.removeEntriesCompletely('item', event => event.remove('minecraft:gravel'))
```

## What it does

Puts gravel in the separate `completelyRemovedEntries` list. The effect on the interface depends on the viewer.

## Fluid example

```javascript
// Handle RecipeViewerEvents.removeEntriesCompletely with the callback below.
// Type, viewer callback.
RecipeViewerEvents.removeEntriesCompletely('fluid', event => event.remove('minecraft:water'))
```

Records water in the complete removal list.
