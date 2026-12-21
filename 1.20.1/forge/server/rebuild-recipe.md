---
title: "Rebuild a recipe from its component values"
topic_id: core.recipes.rebuild-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.rebuild-recipe.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/rebuild-recipe.js`

## Syntax

`r.createRecipe()`

Rebuild the recipe after serializing and reading it back. Compare the output and ingredient count on the `recipe` and `final` lines.

## Example

```javascript
// Rebuild a recipe from its component values.
ServerEvents.recipes(event => {
	// Rebuild a recipe from its component values.
	event.forEachRecipe({ id: 'minecraft:flint_and_steel' }, r => {
		// Read the component key for the result.
		const key = r.getAllValueMap().get('result').key
		// Save the current output.
		const saved = r.getValue(key)
		// Serialize the original output.
		const a = r.writeOutputItem(saved)
		// Rebuild a recipe from its component values.
		r.setValue(key, saved)
		r.serialize()
		r.deserialize(false)
		// Read the output after deserialization.
		const b = r.writeOutputItem(r.get('result'))
		r.deserialize(true)
		// Build the flint and steel recipe again.
		const rebuilt = r.createRecipe()
		console.info(
			'recipe ' +
				[
					a.get('item').asString,
					b.get('item').asString,
					rebuilt.id,
					rebuilt.ingredients.size()
				].join('/')
		)
	})
})
// Check the recipe after loading.
ServerEvents.loaded(event => {
	// Find the loaded flint and steel recipe.
	const loaded = event.server.recipeManager
		.byKey(Utils.id('minecraft:flint_and_steel'))
		.get()
	console.info(
		'final ' +
			[
				loaded.ingredients.size(),
				loaded.getResultItem(event.server.registryAccess()).id
			].join('/')
	)
})
```

## What it does

After serialization and deserialization with both Boolean settings, `r.createRecipe()` returned a flint-and-steel recipe with two ingredients. The server recipe manager loaded the same output and ingredient count.
