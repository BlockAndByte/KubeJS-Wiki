---
title: "Combine ingredient choices"
topic_id: core.server.ingredient-union
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-union.example1
---

Look for `ingredient-union` in the log.

Save this in `kubejs/server_scripts/ingredient-union.js`. Start the server.

## Syntax

`simple.or(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:coal'` | Alternative ingredient to accept. |

Allow coal or sticks. Read the first two results.

## Example

```javascript
// Combine ingredient choices.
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
		'ingredient-union sets ' +
			[
				pair.test(stick),
				pair.test(coal),
				pair.and(simple).test(stick),
				pair.and(simple).test(coal),
				pair.subtract(simple).test(coal),
				pair.subtract(simple).test(stick)
			].join('/')
	)
	console.info(
		'ingredient-union lists ' +
			[
				simple.first.id,
				pair.stacks.size(),
				pair.displayStacks.size(),
				pair.itemTypes.size(),
				pair.itemIds.size()
			].join('/')
	)
})
```

## What it does

Use `Ingredient.of('minecraft:stick').or('minecraft:coal')` to accept either item. The resulting ingredient contained two item types and two display stacks.
