---
title: Set an item name at creation
topic_id: core.server.guide-parts-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-name.example
section: Server scripts
related:
  - core.server.guide-parts-cost
  - core.server.guide-parts-stack
  - core.server.guide-parts-food
  - core.server.guide-parts-bucket
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:item_name': 'Garden marker' }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:stick', { 'minecraft:item_name': 'Garden marker' })
	console.info('Set an item name at creation = ' + stack.hoverName.string)
})
```

## What it does

The temporary stick’s hover name reads `Garden marker`.
