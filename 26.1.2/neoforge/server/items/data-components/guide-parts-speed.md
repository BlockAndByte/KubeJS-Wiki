---
title: Compare hoe speed modifiers
topic_id: core.server.guide-parts-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-speed.example
section: Server scripts
related:
  - core.server.guide-parts-attribute
  - core.server.guide-parts-fire-before
  - core.server.guide-parts-bundle
  - core.server.guide-parts-unbreakable
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack. Changes apply only to the temporary stack.

## Syntax

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:wooden_hoe'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:damage': 1 }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info('Compare hoe speed modifiers (speed) = ' + stack.attackSpeed)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:wooden_hoe', { 'minecraft:damage': 1 })
	console.info('Compare hoe speed modifiers (speed control) = ' + stack.attackSpeed)
})
```

## What it does

The diamond hoe returns `0` and the wooden hoe returns `-3`. The example reads item values without equipping either tool.
