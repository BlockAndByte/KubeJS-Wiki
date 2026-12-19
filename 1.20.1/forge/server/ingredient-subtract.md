---
title: "Exclude an ingredient"
topic_id: core.server.ingredient-subtract
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-subtract.example1
---

Look for `CORE1201 ingredient-subtract` in the log.

Save this in `kubejs/server_scripts/ingredient-subtract.js`. Start the server.

```javascript
// Exclude an ingredient.
ServerEvents.loaded(event => {
	const stick = Item.of('minecraft:stick')
	const coal = Item.of('minecraft:coal')
	const simple = Ingredient.of('minecraft:stick')
	const pair = simple.or('minecraft:coal')
	console.info(
		'CORE1201 ingredient-subtract sets ' +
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

Applying `.subtract('minecraft:stick')` to the stick or coal choice kept coal and rejected sticks.
