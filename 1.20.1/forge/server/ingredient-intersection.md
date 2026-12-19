---
title: "Require both ingredient tests"
topic_id: core.server.ingredient-intersection
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-intersection.example1
---

Look for `CORE1201 ingredient-intersection` in the log.

Save this in `kubejs/server_scripts/ingredient-intersection.js`. Start the server.

```javascript
// Require both ingredient tests.
ServerEvents.loaded(event => {
	const stick = Item.of('minecraft:stick')
	const coal = Item.of('minecraft:coal')
	const simple = Ingredient.of('minecraft:stick')
	const pair = simple.or('minecraft:coal')
	console.info(
		'CORE1201 ingredient-intersection sets ' +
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
})
```

## What it does

Starting with a stick or coal choice, applying `.and('minecraft:stick')` accepted sticks and rejected coal.
