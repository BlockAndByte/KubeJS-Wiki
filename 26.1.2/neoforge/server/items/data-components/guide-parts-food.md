---
title: Set nutrition on a stack
topic_id: core.server.guide-parts-food
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-food.example
section: Server scripts
related:
  - core.server.guide-parts-stack
  - core.server.guide-parts-name
  - core.server.guide-parts-bucket
  - core.server.data-component-empty-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:food': { nutrition: 3, saturation: 0.5 } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:stick', {
		'minecraft:food': { nutrition: 3, saturation: 0.5 }
	})
	console.info('Set nutrition on a stack = ' + stack.get('minecraft:food').nutrition())
})
```

## What it does

Sets the food component’s nutrition to 3 and saturation to 0.5. The log confirms the nutrition value. This check does not establish that the stack can be eaten.
