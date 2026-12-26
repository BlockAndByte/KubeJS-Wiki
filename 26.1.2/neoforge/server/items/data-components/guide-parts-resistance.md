---
title: Add fire resistance to a stack
topic_id: core.server.guide-parts-resistance
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-resistance.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:damage_resistant': { types: '#minecraft:is_fire' } }` | The values to apply to this stack. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Item ID or stack used to create the stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:stick', {
		'minecraft:damage_resistant': { types: '#minecraft:is_fire' }
	})
	console.info(
		'Add fire resistance to a stack (resistance) = ' +
			(stack.get('minecraft:damage_resistant') != null)
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:stick')
	console.info(
		'Add fire resistance to a stack (empty control) = ' +
			(stack.get('minecraft:damage_resistant') == null)
	)
})
```

## What it does

The first stick has a damage resistance component. The ordinary stick in the second check has none. Both checks return `true`.
