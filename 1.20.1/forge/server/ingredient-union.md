---
title: "Combine ingredient choices"
topic_id: core.server.ingredient-union
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-union.example1
---

Look for `CORE1201 ingredient-union` in the log.

Save this in `kubejs/server_scripts/ingredient-union.js`. Start the server.

```javascript
// Combine ingredient choices.
ServerEvents.loaded(event => {
	const stick = Item.of('minecraft:stick')
	const coal = Item.of('minecraft:coal')
	const simple = Ingredient.of('minecraft:stick')
	const pair = simple.or('minecraft:coal')
	console.info(
		'CORE1201 ingredient-union sets ' +
			[
				pair.test(stick),
				pair.test(coal),
				pair.and(simple).test(stick),
				pair.and(simple).test(coal),
				pair.subtract(simple).test(coal),
				pair.subtract(simple).test(stick)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 ingredient-union lists ' +
			[
				simple.first.id,
				pair.stacks.size(),
				pair.displayStacks.size(),
				pair.itemTypes.size(),
				pair.itemIds.size()
			].join('/') +
			' END'
	)
})
```

## What it does

Use `Ingredient.of('minecraft:stick').or('minecraft:coal')` to accept either item. The resulting ingredient contained two item types and two display stacks.
