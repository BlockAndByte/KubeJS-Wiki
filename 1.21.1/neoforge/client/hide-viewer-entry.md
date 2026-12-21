---
title: "Hide an item in a recipe viewer"
topic_id: core.client.hide-viewer-entry
kind: guide
folders:
  - client_scripts
examples:
  - core.client.hide-viewer-entry.example1
---

Save this in `kubejs/client_scripts/hide-viewer-entry.js`. Restart Minecraft and open a world.

## Syntax

`RecipeViewerEvents.removeEntries(type, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'item'` | Select item entries. |
| `callback` | `event => { … }` | Choose which entries to hide when the viewer builds its index. |

## Example

```javascript
// Select item entries and supply the callback that filters the viewer index.
RecipeViewerEvents.removeEntries('item', event => {
	// Remove the item from the viewer index.
	event.remove('minecraft:diamond_hoe')
})
```

## What it does

The diamond hoe disappears from the item index. The diamond pickaxe stays in the index, and the server still lists a diamond hoe as the result of its crafting recipe.

The same script worked with JEI 19.76.1.484, REI 16.0.799 and EMI 1.1.24, each installed separately. After `/reload` the pickaxe remained in the index and the hoe stayed hidden in all three viewers. Hiding an item and hiding its crafting recipe are separate operations.

[Compare recipe viewer callbacks](recipe-viewer-events.html) for other ways to change viewer entries.
