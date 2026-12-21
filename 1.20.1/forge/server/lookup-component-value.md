---
title: "Look up a recipe component value"
topic_id: core.server.lookup-component-value
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.lookup-component-value.example1
  - core.server.lookup-component-value.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

## Syntax

`map.getValue(recipe, key)`

Pass the recipe context and the key object. Read the `keys` line for the missing, populated and optional cases.

## Examples

`kubejs/startup_scripts/lookup-component-value.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	// Choose a string component for both keys.
	const t = event.components.anyString()
	global.primary = t.key('name')['alt(java.lang.String)']('title')
	global.optionalKey = t.key('other').optional('fallback')
})
```

`kubejs/server_scripts/lookup-component-value.js`

```javascript
// Look up a recipe component value.
ServerEvents.recipes(event => {
	// Look up a recipe component value.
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
		// Look up a recipe component value.
		const holder = new Holder(k, 0)
		// Parse a title and an unrelated field.
		const json = Java.loadClass('com.google.gson.JsonParser').parseString(
			'{"title":"oak","untouched":7}'
		).asJsonObject
		// Look up a recipe component value.
		c.readFromJson(r, holder, json)
		// Keep the value read from JSON.
		const a = holder.value
		// Look up a recipe component value.
		c.readFromMap(r, holder, { title: 'birch' })
		// Keep the value read from the map.
		const b = holder.value
		// Look up a recipe component value.
		c.readFromMap(r, holder, { name: 'stone', title: 'iron' })
		// Look up a recipe component value.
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
			// Look up a recipe component value.
			map.getValue(r, k)
		} catch (err) {
			required = String(err).includes('missing')
		}
		// Look up a recipe component value.
		map.put(k, 'garden')
		console.info(
			'keys ' +
				[
					required,
					// Look up a recipe component value.
					map.getValue(r, k),
					// Look up a recipe component value.
					map.getValue(r, global.optionalKey) == null
				].join('/')
		)
	})
})
```

## What it does

An absent required key raised an error. After insertion, the same key returned `garden`. An absent optional key returned `null` even with a declared default.
