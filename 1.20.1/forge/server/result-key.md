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

`kubejs/server_scripts/result-key.js`

## Syntax

`r.getValue(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `key` | Key to look up or store. |

`r.setValue(key, saved)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `key` | Key to look up or store. |
| `saved` | `saved` | Previously saved value to restore. |

Use the key from the result entry, then pass that key and the saved stack to `r.setValue(key, saved)`.

## Example

```javascript
// Access a result by schema key.
ServerEvents.recipes(event => {
	// Access a result by schema key.
	event.forEachRecipe({ id: 'minecraft:flint_and_steel' }, r => {
		// Read the component key for the result.
		const key = r.getAllValueMap().get('result').key
		// Save the current output.
		const saved = r.getValue(key)
		// Serialize the original output.
		const a = r.writeOutputItem(saved)
		// Access a result by schema key.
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

The result entry in `r.getAllValueMap()` supplied a key for `r.getValue(key)` and `r.setValue(key, saved)`. Restoring the flint and steel result retained both ingredients.
