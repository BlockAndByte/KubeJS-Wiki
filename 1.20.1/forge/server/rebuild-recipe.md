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

```javascript
// Rebuild a recipe from its component values.
ServerEvents.recipes(event => {
	// Rebuild a recipe from its component values.
	event.forEachRecipe({ id: 'minecraft:flint_and_steel' }, r => {
		const key = r.getAllValueMap().get('result').key
		const saved = r.getValue(key)
		const a = r.writeOutputItem(saved)
		// Rebuild a recipe from its component values.
		r.setValue(key, saved)
		r.serialize()
		r.deserialize(false)
		const b = r.writeOutputItem(r.get('result'))
		r.deserialize(true)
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
ServerEvents.loaded(event => {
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
