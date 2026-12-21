---
title: Set a filled map’s color component
topic_id: core.server.guide-parts-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-map.example
section: Server scripts
related:
  - core.server.data-component-map-text
  - core.server.data-component-patch-text
  - core.server.guide-parts-sound
  - core.server.guide-parts-cost
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:filled_map'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:map_color': 795192 }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:filled_map', { 'minecraft:map_color': 795192 })
	console.info(
		'Set a filled maps color component = ' + (stack.get('minecraft:map_color') != null)
	)
})
```

## What it does

Adds the packed color value 795192 to a filled map. The presence check returns `true`.
