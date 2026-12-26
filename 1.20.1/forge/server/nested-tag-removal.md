---
title: "Remove an item from a nested tag"
topic_id: core.server.nested-tag-removal
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nested-tag-removal.example1
---

Save this in `kubejs/server_scripts/nested-tag-removal.js`. Start the server.

## Syntax

`event.remove(tagId, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tagId` | `'forge:basket'` | Tag to remove matching entries from. |
| `entry` | `'minecraft:apple'` | Entry to exclude from the tag. |

`event.remove(tagId, entry)` takes a direct item ID or a nested tag reference beginning with `#`. Removing one route can leave the other intact.

## Example

```javascript
// Edit item tags when server data loads.
ServerEvents.tags('item',event=>{
	// Put apples and melon slices in the orchard tag.
	event.add('forge:orchard',['minecraft:apple','minecraft:melon_slice'])
	// Fill the basket with the orchard tag, an apple and a stick.
	event.add('forge:basket',['#forge:orchard','minecraft:apple','minecraft:stick'])
	// Remove the directly listed apple from the basket.
	event.remove('forge:basket','minecraft:apple')
	// Fill the box with the same three entries.
	event.add('forge:box',['#forge:orchard','minecraft:apple','minecraft:stick'])
	// Remove the orchard reference from the box.
	event.remove('forge:box','#forge:orchard')
})
```

## What it does

The basket still contains apples through the orchard tag. The box keeps its directly added apple and loses the melon slice when the orchard reference is removed. Removing a direct item leaves any nested tag references in place.
