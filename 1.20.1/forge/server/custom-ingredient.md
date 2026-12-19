---
title: "Filter stacks with a predicate"
topic_id: core.server.custom-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-ingredient.example1
---

Look for `CORE1201 custom-ingredient` in the log.

Save this in `kubejs/server_scripts/custom-ingredient.js`. Start the server.

```javascript
// Filter stacks with a predicate.
ServerEvents.loaded(event => {
	const stick = Item.of('minecraft:stick')
	const coal = Item.of('minecraft:coal')
	// Filter stacks with a predicate.
	const extra = Ingredient.custom('minecraft:stick', stack => stack.count > 1)
	const custom = Ingredient.custom(stack => stack.id === 'minecraft:coal')
	console.info(
		'CORE1201 custom-ingredient custom ' +
			[
				extra.test(stick),
				extra.test(stick.withCount(2)),
				extra.test(coal.withCount(2)),
				custom.test(coal),
				custom.test(stick)
			].join('/') +
			' END'
	)
})
```

## What it does

An ingredient created with `Ingredient.custom('minecraft:stick', stack => stack.count > 1)` accepted two sticks. It rejected a single stick and two coal. A predicate without a parent also worked.
