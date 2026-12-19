---
title: "Access a result by schema key"
topic_id: core.recipes.result-key
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.result-key.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/result-key.js`

```javascript
// Access a result by schema key.
ServerEvents.recipes(event => {
	// Access a result by schema key.
	event.forEachRecipe({ id: 'minecraft:flint_and_steel' }, r => {
		const key = r.getAllValueMap().get('result').key
		const saved = r.getValue(key)
		const a = r.writeOutputItem(saved)
		// Access a result by schema key.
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

The result entry in `r.getAllValueMap()` supplied a key for `r.getValue(key)` and `r.setValue(key, saved)`. Restoring the flint and steel result retained both ingredients.
