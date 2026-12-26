---
title: Distinguish item stacks in JEI
topic_id: core.client.jei-item-subtypes
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-item-subtypes.example
section: Client scripts
related:
  - core.client.jei-fluids
  - core.server.viewer-subtypes
  - core.server.group-viewer-entries
  - core.client.jei-hide-category
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

With JEI installed, choose which stack details count toward identity. These examples use core KubeJS without the KubeJEI addon.

## Syntax

`event.register(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item or stack to use. |
| `callback` | `stack => { … }` | Handles the selected entry when the registered hook runs. |

`RecipeViewerEvents.registerSubtypes(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'item'` | Viewer entry type to work with, such as items or fluids. |
| `callback` | `event => { … }` | Runs when `RecipeViewerEvents.registerSubtypes` fires. |

`event.register(item, callback)` gives JEI a client-side way to distinguish stacks. Server scripts have different restrictions.

## Example

```javascript
// Define the differences JEI should recognize
// Type, viewer callback.
RecipeViewerEvents.registerSubtypes('item', event => {
	// Distinguish stick stacks by count
	// Item, subtype callback.
	event.register('minecraft:stick', stack => 'n' + stack.getCount())
	// Distinguish paper by its custom name
	// Item, components to compare.
	event.useComponents('minecraft:paper', ['minecraft:custom_name'])
})
// Add another stick entry
// Type, viewer callback.
RecipeViewerEvents.addEntries('item', event => {
	// Show a pair of sticks
	// Item, count.
	event.add([Item.of('minecraft:stick', 2)])
})
```

## What it does

JEI distinguishes one stick from two and named paper from plain paper. The list includes the two-stick stack. For the separate server-side restrictions, see [server subtype registration](../../../server/recipes/recipe-viewer/viewer-subtypes.md).
