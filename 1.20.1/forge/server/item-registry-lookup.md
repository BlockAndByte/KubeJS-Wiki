---
title: "Look up an item by ID"
topic_id: core.server.item-registry-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-registry-lookup.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/item-registry-lookup.js`

## Syntax

`Item.getItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'stick'` | Item identifier to resolve. |

`Item.getItem(id)` resolves an item definition. Compare it with the item behind a stack.

## Example

```javascript
// Look up an item by ID.
ServerEvents.loaded(event => {
	// Prepare a vanilla stick.
	const stick = Item.of('minecraft:stick')
	// Prepare a second item to compare.
	const diamond = Item.of('minecraft:diamond')
	function present(fn) {
		try {
			return typeof fn() === 'function'
		} catch (e) {
			return false
		}
	}
	console.info(
		'binding ' +
			[
				present(() => Item.getRawItem),
				present(() => Ingredient.ofNetwork),
				Item.getItem('stick') === stick.item,
				Item.getItem('minecraft:diamond') === diamond.item,
				Item.getId(stick.item).toString()
			].join('/')
	)
})
```

## What it does

Item.getItem('stick') and Item.getItem('minecraft:diamond') returned the same items as the corresponding stacks. Item.getId on the stick returned minecraft:stick. The Item binding does not expose getRawItem.
