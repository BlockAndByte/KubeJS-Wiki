---
title: "Require both ingredient conditions"
topic_id: core.server.ingredient-helper-and
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-helper-and.example1
---

Save this in `kubejs/server_scripts/ingredient-helper-and.js` and start the server or reopen the world.

## Syntax

`IngredientHelper.and(list)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `list` | `[IngredientHelper.regex(/^minecraft:oak_/), wood]` | Second ingredient condition that must also match. |

`IngredientHelper.and(list)` requires a match for every entry.

## Example

```javascript
// Require both ingredient conditions.
ServerEvents.loaded(event => {
	// Start with all logs.
	const wood = IngredientHelper.tag('minecraft:logs')
	// Keep only logs with an oak_ item name.
	const filter = IngredientHelper.and([IngredientHelper.regex(/^minecraft:oak_/), wood])
	console.info('and oak_log: ' + filter.test(Item.of('minecraft:oak_log')))
	console.info('and birch_log: ' + filter.test(Item.of('minecraft:birch_log')))
	console.info('and apple: ' + filter.test(Item.of('minecraft:apple')))
})
```

## What it does

Only the oak log matched. The birch log failed the name check and the apple failed the tag check.
