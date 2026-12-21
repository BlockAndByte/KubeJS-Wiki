---
title: "Read and write alternate recipe keys"
topic_id: core.server.recipe-alias-io
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.recipe-alias-io.example1
  - core.server.recipe-alias-io.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`c.readFromMap(r, holder, data)`

Pass the recipe, the destination holder and the object to read. Compare `title` with the primary key `name`.

## Examples

`kubejs/startup_scripts/recipe-alias-io.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	// Choose a string component for both keys.
	const t = event.components.anyString()
	global.primary = t.key('name')['alt(java.lang.String)']('title')
	global.optionalKey = t.key('other').optional('fallback')
})
```

`kubejs/server_scripts/recipe-alias-io.js`

```javascript
// Read and write alternate recipe keys.
ServerEvents.recipes(event => {
	// Read and write alternate recipe keys.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => {
		// Load the holder for one component value.
		const Holder = Java.loadClass(
			'dev.latvian.mods.kubejs.recipe.component.RecipeComponentValue'
		)
		// Load the map that stores values by key.
		const Values = Java.loadClass(
			'dev.latvian.mods.kubejs.recipe.component.ComponentValueMap'
		)
		// Use the key with the title alias.
		const k = global.primary
		// Read and write through its component.
		const c = k.component
		// Read and write alternate recipe keys.
		const holder = new Holder(k, 0)
		// Parse a title and an unrelated field.
		const json = Java.loadClass('com.google.gson.JsonParser').parseString(
			'{"title":"oak","untouched":7}'
		).asJsonObject
		// Read and write alternate recipe keys.
		c.readFromJson(r, holder, json)
		// Keep the value read from JSON.
		const a = holder.value
		// Read and write alternate recipe keys.
		c.readFromMap(r, holder, { title: 'birch' })
		// Keep the value read from the map.
		const b = holder.value
		// Read and write alternate recipe keys.
		c.readFromMap(r, holder, { name: 'stone', title: 'iron' })
		// Read and write alternate recipe keys.
		c.writeToJson(r, holder, json)
		console.info(
			'alias ' +
				[
					a,
					b,
					json.get('name').asString,
					json.has('title'),
					json.get('untouched').asInt
				].join('/')
		)
		// Reserve room for the two keys.
		const map = new Values(2)
		let required = false
		try {
			// Read and write alternate recipe keys.
			map.getValue(r, k)
		} catch (err) {
			required = String(err).includes('missing')
		}
		// Read and write alternate recipe keys.
		map.put(k, 'garden')
		console.info(
			'keys ' +
				[
					required,
					// Read and write alternate recipe keys.
					map.getValue(r, k),
					// Read and write alternate recipe keys.
					map.getValue(r, global.optionalKey) == null
				].join('/')
		)
	})
})
```

## What it does

The alias supplied `oak` from JSON and `birch` from a map. With both keys present, `name` won. Writing the value kept `stone` under `name`, removed `title` and preserved `untouched`.
