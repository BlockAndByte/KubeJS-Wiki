---
title: "Filter stacks with a predicate"
topic_id: core.server.custom-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-ingredient.example1
---

Look for `custom-ingredient` in the log.

Save this in `kubejs/server_scripts/custom-ingredient.js`. Start the server.

## Syntax

`Ingredient.custom(parent, predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `parent` | `'minecraft:stick'` | Base ingredient that must match before the additional condition is checked. |
| `predicate` | `stack => { … }` | Decides which values match. |

`Ingredient.custom(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `stack => { … }` | Decides which values match. |

Test the parent ingredient and stack condition together. The single-argument form supplies just the predicate.

## Example

```javascript
// Filter stacks with a predicate.
ServerEvents.loaded(event => {
	// Prepare a single stick.
	const stick = Item.of('minecraft:stick')
	// Use coal to check the parent restriction.
	const coal = Item.of('minecraft:coal')
	// Filter stacks with a predicate.
	const extra = Ingredient.custom('minecraft:stick', stack => stack.count > 1)
	// Match coal by ID without a parent.
	const custom = Ingredient.custom(stack => stack.id === 'minecraft:coal')
	console.info(
		'custom-ingredient custom ' +
			[
				extra.test(stick),
				extra.test(stick.withCount(2)),
				extra.test(coal.withCount(2)),
				custom.test(coal),
				custom.test(stick)
			].join('/')
	)
})
```

## What it does

An ingredient created with `Ingredient.custom('minecraft:stick', stack => stack.count > 1)` accepted two sticks. It rejected a single stick and two coal. A predicate without a parent also worked.
