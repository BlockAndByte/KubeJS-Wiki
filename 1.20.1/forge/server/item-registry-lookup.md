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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/item-registry-lookup.js`

```javascript
// Look up an item by ID.
ServerEvents.loaded(event => {
	const stick = Item.of('minecraft:stick')
	const diamond = Item.of('minecraft:diamond')
	function present(fn) {
		try {
			return typeof fn() === 'function'
		} catch (e) {
			return false
		}
	}
	console.info(
		'CORE1201 binding ' +
			[
				present(() => Item.getRawItem),
				present(() => Ingredient.ofNetwork),
				Item.getItem('stick') === stick.item,
				Item.getItem('minecraft:diamond') === diamond.item,
				Item.getId(stick.item).toString()
			].join('/') +
			' END'
	)
})
```

## What it does

Item.getItem('stick') and Item.getItem('minecraft:diamond') returned the same items as the corresponding stacks. Item.getId on the stick returned minecraft:stick. The Item binding does not expose getRawItem.
