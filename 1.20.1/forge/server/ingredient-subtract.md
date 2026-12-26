---
title: "Exclude an ingredient"
topic_id: core.server.ingredient-subtract
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-subtract.example1
---

Look for `ingredient-subtract` in the log.

Save this in `kubejs/server_scripts/ingredient-subtract.js`. Start the server.

## Syntax

`pair.subtract(simple).test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `simple` | `simple` | Alternative that the resulting ingredient must reject. |
| `input` | `coal` | Candidate value to check against the predicate. |

Exclude sticks from the pair. Read the last two results.

## Example

```javascript
// Exclude an ingredient.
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
		'ingredient-subtract sets ' +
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

Applying `.subtract('minecraft:stick')` to the stick or coal choice kept coal and rejected sticks.
