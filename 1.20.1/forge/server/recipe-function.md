---
title: "Look up a recipe function by type"
topic_id: core.recipes.recipe-function
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.recipe-function.example1
---

Save this in `kubejs/server_scripts/recipe-function.js`. Start the server.

## Syntax

`event.getRecipeFunction(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:crafting_shaped'` | Recipe type to look up. |

Pass `minecraft:crafting_shaped` to obtain the function stored in `make`. Call it with the output, the three pattern rows and the letter-to-ingredient mapping, in that order.

## Example

```javascript
// Handle recipe loading.
ServerEvents.recipes(event => {
	// Identify the vanilla chestplate recipe.
	const exact={id:'minecraft:diamond_chestplate'}
	// Find the function for shaped crafting.
	const make=event.getRecipeFunction('minecraft:crafting_shaped')
	// Remove just the original chestplate recipe.
	event.remove(exact)
	// Supply the output, three rows and the key mapping D to diamonds.
	make('minecraft:diamond_chestplate',[
		'D D',
		'DDD',
		'DDD'
	],{D:'minecraft:diamond'}).id('minecraft:diamond_chestplate').group('armor')
})
```

## What it does

The shaped recipe function recreated the vanilla diamond chestplate. The top center was empty and the other eight slots took diamonds. Looking up a nonexistent type returned null.
