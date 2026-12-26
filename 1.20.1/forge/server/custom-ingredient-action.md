---
title: "Register a custom ingredient action"
topic_id: core.recipes.custom-ingredient-action
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.custom-ingredient-action.example1
---

Save this in `kubejs/server_scripts/custom-ingredient-action.js`. Start the server.

## Syntax

`Ingredient.registerCustomIngredientAction(name, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'return_stick'` | Name shared with the recipe that invokes the action. |
| `callback` | `(old, index, grid) => { … }` | Runs the named action on the matching crafting ingredient. |

Register the callback inside `ServerEvents.recipes`. It receives the old stack, slot number and grid. Pass the same name to `customIngredientAction` after the slot filter.

## Example

```javascript
// Build the replacement recipe during recipe loading.
ServerEvents.recipes(event => {
	// Name the action and supply a callback for the old stack, slot and grid.
	Ingredient.registerCustomIngredientAction('return_stick', (old, index, grid) => {
		return old.copy()
	})
	// Remove the vanilla hoe recipe.
	event.remove({id:'minecraft:diamond_hoe'})
	// Pass the output, grid rows and symbols for diamonds and sticks.
	event.shaped('minecraft:diamond_hoe', [
		'DD',
		' S',
		' S'
	], {D:'minecraft:diamond', S:'minecraft:stick'})
		// Filter by ingredient and slot, then name the callback.
		.customIngredientAction({item:'minecraft:stick',index:4},'return_stick')
})
```

## What it does

The callback received a stick at zero-based slot 4. It returned a copy, leaving that stick in the center and consuming the stick below it.

## Issues

> Registration at the top of the server script did not preserve the stick. The server script manager clears the action map after loading scripts. Register inside the recipe event as shown.
