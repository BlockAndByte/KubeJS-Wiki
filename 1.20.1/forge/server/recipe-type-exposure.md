---
title: "Check a recipe function for createRecipe"
topic_id: core.server.recipe-type-exposure
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-type-exposure.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/recipe-type-exposure.js`

## Syntax

`f.createRecipe(createRecipe).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `createRecipe` | `['4x minecraft:birch_planks', ['#minecraft:birch_logs']]` | Recipe arguments in the order required by the selected recipe type. |
| `group` | `'planks'` | Recipe book group for related recipes. |
| `id` | `'minecraft:birch_planks'` | Sets the recipe identifier. |

`typeof f.createRecipe`

Check whether the function exposes a callable `createRecipe` member before trying to replace the recipe.

## Example

```javascript
// Check a recipe function for createRecipe.
ServerEvents.recipes(event => {
	// Look up the shapeless crafting function.
	const f = event.getRecipeFunction('minecraft:crafting_shapeless')
	// Check for the Java creation method.
	const create = typeof f.createRecipe === 'function'
	console.info('api ' + create)
	if (create) {
		// Remove the original recipe only if the method exists.
		event.remove({ id: 'minecraft:birch_planks' })
		f.createRecipe(['4x minecraft:birch_planks', ['#minecraft:birch_logs']])
			.group('planks')
			.id('minecraft:birch_planks')
	}
})
// Inspect the planks after loading.
ServerEvents.loaded(event => {
	// Read the running server.
	const s = event.server
	// Look up the birch planks recipe.
	const r = s.recipeManager.byKey(Utils.id('minecraft:birch_planks')).get()
	// Read its output stack.
	const result = r.getResultItem(s.registryAccess())
	console.info(
		'boards ' +
			[
				result.id,
				result.count,
				r.group,
				r.ingredients.get(0).test(Item.of('minecraft:birch_log'))
			].join('/')
	)
})
```

## What it does

The function returned by event.getRecipeFunction for minecraft:crafting_shapeless did not expose createRecipe as a JavaScript method. This check left the vanilla birch planks recipe intact.
