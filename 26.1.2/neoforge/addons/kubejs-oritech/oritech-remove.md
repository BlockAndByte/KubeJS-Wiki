---
title: Remove a source block
topic_id: addon.kubejs-oritech.oritech-remove
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-remove.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Remove one entry while keeping the rest of the source data.

## Syntax

`event.remove(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:tnt'` | Identifier of the item to remove. |

Call `event.remove(itemId)` inside `OritechEvents.schrodingersSourceModification` to remove a source by item ID.

## Example

```javascript
// Edit the source data when server resources load.
OritechEvents.schrodingersSourceModification(event => {
	// Remove TNT from the source map.
	event.remove('minecraft:tnt')
})
```

## What it does

TNT loses its source entry. The dragon egg keeps its original quality of 3.
