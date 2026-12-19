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

Look for `CORE1201` in the log to find the values printed by the script.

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
			'CORE1201 recipe ' +
				[
					a.get('item').asString,
					b.get('item').asString,
					rebuilt.id,
					rebuilt.ingredients.size()
				].join('/') +
				' END'
		)
	})
})
ServerEvents.loaded(event => {
	const loaded = event.server.recipeManager
		.byKey(Utils.id('minecraft:flint_and_steel'))
		.get()
	console.info(
		'CORE1201 final ' +
			[
				loaded.ingredients.size(),
				loaded.getResultItem(event.server.registryAccess()).id
			].join('/') +
			' END'
	)
})
```

## What it does

After serialization and deserialization with both Boolean settings, `r.createRecipe()` returned a flint-and-steel recipe with two ingredients. The server recipe manager loaded the same output and ingredient count.
