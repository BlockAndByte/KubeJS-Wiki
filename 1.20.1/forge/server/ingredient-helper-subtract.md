---
title: "Exclude birch from the log tag"
topic_id: core.server.ingredient-helper-subtract
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-helper-subtract.example1
---

Save this in `kubejs/server_scripts/ingredient-helper-subtract.js` and start the server or reopen the world.

## Syntax

`IngredientHelper.subtract(base, excluded)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `base` | `wood` | Original ingredient to narrow. |
| `excluded` | `Ingredient.of('minecraft:birch_log')` | Alternative that the resulting ingredient must reject. |

`IngredientHelper.subtract(base, excluded)` removes matching items from the base ingredient.

## Example

```javascript
// Exclude an ingredient.
ServerEvents.loaded(event => {
	// Start with all logs.
	const wood = IngredientHelper.tag('minecraft:logs')
	// Start with the log tag and exclude birch logs.
	const filter = IngredientHelper.subtract(wood, Ingredient.of('minecraft:birch_log'))
	console.info('subtract oak_log: ' + filter.test(Item.of('minecraft:oak_log')))
	console.info('subtract birch_log: ' + filter.test(Item.of('minecraft:birch_log')))
	console.info('subtract apple: ' + filter.test(Item.of('minecraft:apple')))
})
```

## What it does

The oak log matched. The birch log was excluded, and the apple was outside the original tag.
