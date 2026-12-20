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

`kubejs/startup_scripts/recipe-alias-io.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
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
		const Holder = Java.loadClass(
			'dev.latvian.mods.kubejs.recipe.component.RecipeComponentValue'
		)
		const Values = Java.loadClass(
			'dev.latvian.mods.kubejs.recipe.component.ComponentValueMap'
		)
		const k = global.primary
		const c = k.component
		// Read and write alternate recipe keys.
		const holder = new Holder(k, 0)
		const json = Java.loadClass('com.google.gson.JsonParser').parseString(
			'{"title":"oak","untouched":7}'
		).asJsonObject
		// Read and write alternate recipe keys.
		c.readFromJson(r, holder, json)
		const a = holder.value
		// Read and write alternate recipe keys.
		c.readFromMap(r, holder, { title: 'birch' })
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

With title registered as an alias for name, both JSON and map readers accepted title. When both keys were present the primary name won. Writing the component removed title, kept name and left an unrelated numeric field intact. The same JSON and map operations worked with strings, arrays, pairs, alternatives, mapped strings and custom objects. Rewriting the selected field kept a separate numeric field unchanged.
