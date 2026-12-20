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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/lookup-component-value.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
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
		const Holder = Java.loadClass(
			'dev.latvian.mods.kubejs.recipe.component.RecipeComponentValue'
		)
		const Values = Java.loadClass(
			'dev.latvian.mods.kubejs.recipe.component.ComponentValueMap'
		)
		const k = global.primary
		const c = k.component
		// Look up a recipe component value.
		const holder = new Holder(k, 0)
		const json = Java.loadClass('com.google.gson.JsonParser').parseString(
			'{"title":"oak","untouched":7}'
		).asJsonObject
		// Look up a recipe component value.
		c.readFromJson(r, holder, json)
		const a = holder.value
		// Look up a recipe component value.
		c.readFromMap(r, holder, { title: 'birch' })
		const b = holder.value
		// Look up a recipe component value.
		c.readFromMap(r, holder, { name: 'stone', title: 'iron' })
		// Look up a recipe component value.
		c.writeToJson(r, holder, json)
		console.info(
			'CORE1201 alias ' +
				[
					a,
					b,
					json.get('name').asString,
					json.has('title'),
					json.get('untouched').asInt
				].join('/') +
				' END'
		)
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
			'CORE1201 keys ' +
				[
					required,
					// Look up a recipe component value.
					map.getValue(r, k),
					// Look up a recipe component value.
					map.getValue(r, global.optionalKey) == null
				].join('/') +
				' END'
		)
	})
})
```

## What it does

ComponentValueMap.getValue takes the recipe and its key. A missing required key raised a missing-value error. A missing optional key returned null, even with a default declared. Copying a RecipeComponentValue kept the index and the value. Calling `setValue` on the copy returned the old value without changing the original. Calling `write()` switched `shouldWrite()` from false to true.
