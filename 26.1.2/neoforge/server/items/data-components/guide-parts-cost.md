---
title: Set a repair cost component
topic_id: core.server.guide-parts-cost
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-cost.example
section: Server scripts
related:
  - core.server.guide-parts-map
  - core.server.guide-parts-sound
  - core.server.guide-parts-stack
  - core.server.guide-parts-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:repair_cost': 7 }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:stick', { 'minecraft:repair_cost': 7 })
	console.info('Set a repair cost component = ' + stack.get('minecraft:repair_cost'))
})
```

## What it does

The stick’s stored repair cost reads back as `7`. This does not calculate the final cost of an anvil operation.
