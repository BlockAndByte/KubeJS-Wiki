---
title: "Require both ingredient tests"
topic_id: core.server.ingredient-intersection
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-intersection.example1
---

Look for `ingredient-intersection` in the log.

Save this in `kubejs/server_scripts/ingredient-intersection.js`. Start the server.

## Syntax

`pair.and(simple).test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `simple` | `simple` | Second ingredient condition that must also match. |
| `input` | `stick` | Candidate value to check against the predicate. |

Keep the stick from the pair. Read the third and fourth results.

## Example

```javascript
// Require both ingredient tests.
ServerEvents.loaded(event => {
	// Prepare the first test stack.
	const stick = Item.of('minecraft:stick')
	// Prepare the alternative stack.
	const coal = Item.of('minecraft:coal')
	// Match sticks alone.
	const simple = Ingredient.of('minecraft:stick')
	// Expand the choice to include coal.
	const pair = simple.or('minecraft:coal')
	console.info(
		'ingredient-intersection sets ' +
			[
				pair.test(stick),
				pair.test(coal),
				pair.and(simple).test(stick),
				pair.and(simple).test(coal),
				pair.subtract(simple).test(coal),
				pair.subtract(simple).test(stick)
			].join('/')
	)
})
```

## What it does

Starting with a stick or coal choice, applying `.and('minecraft:stick')` accepted sticks and rejected coal.
