---
title: "Accept either ingredient"
topic_id: core.server.ingredient-helper-or
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-helper-or.example1
---

Save this in `kubejs/server_scripts/ingredient-helper-or.js` and start the server or reopen the world.

## Syntax

`IngredientHelper.or(list)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `list` | `[Ingredient.of('minecraft:apple'), wood]` | Alternative ingredient to accept. |

`IngredientHelper.or(list)` accepts a match for any entry.

## Example

```javascript
// Accept either ingredient.
ServerEvents.loaded(event => {
	// Start with all logs.
	const wood = IngredientHelper.tag('minecraft:logs')
	// Allow apples as well as logs.
	const filter = IngredientHelper.or([Ingredient.of('minecraft:apple'), wood])
	console.info('or oak_log: ' + filter.test(Item.of('minecraft:oak_log')))
	console.info('or birch_log: ' + filter.test(Item.of('minecraft:birch_log')))
	console.info('or apple: ' + filter.test(Item.of('minecraft:apple')))
})
```

## What it does

The apple, oak log and birch log all matched.
