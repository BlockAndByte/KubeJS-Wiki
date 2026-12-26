---
title: Hide item entries in JEI
topic_id: core.client.jei-item-entries
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-item-entries.example
section: Client scripts
related:
  - core.client.jei-hide-category
  - core.client.jei-hide-recipes
  - core.server.remove-viewer-category
  - core.server.remove-viewer-entry
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

With JEI installed, remove individual items from the ingredient list. These examples use core KubeJS without the KubeJEI addon.

## Syntax

`RecipeViewerEvents.removeEntries(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Viewer entry type to work with, such as items or fluids. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.removeEntries` fires. |

`event.remove(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `'minecraft:gravel'` | Limits which entries the call affects. |

`event.remove('minecraft:gravel')` Select gravel

## Example

```javascript
// Hide gravel from the list
// Type, viewer callback.
RecipeViewerEvents.removeEntries('item', event => {
	// Select gravel
	event.remove('minecraft:gravel')
})
// Remove flint using the complete removal event
// Type, viewer callback.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
	// Select flint
	event.remove('minecraft:flint')
})
```

## What it does

Gravel and flint both become invisible in JEI. Visibility alone does not establish how the two events differ internally.
