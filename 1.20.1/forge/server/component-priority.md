---
title: "Select a component by its keys"
topic_id: core.recipes.component-priority
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.recipes.component-priority.example1
  - core.recipes.component-priority.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-priority.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	const parts = event.components
	const Builder = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.RecipeComponentBuilder'
	)
	global.pair = new Builder(2)
		.add(parts.inputItem().key('material'))
		.add(parts.outputItem().key('product'))
		.inputRole()
})
```

`kubejs/server_scripts/component-priority.js`

```javascript
// Select a component by its keys.
ServerEvents.recipes(event => {
	// Select a component by its keys.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		const b = global.pair
		const c = b.createCopy().outputRole()
		const source = { material: 'minecraft:diamond', product: 'minecraft:diamond_hoe' }
		// Select a component by its keys.
		const value = b.read(recipe, source)
		// Select a component by its keys.
		const serial = b.write(recipe, value)
		// Select a component by its keys.
		const again = b.read(recipe, serial)
		// Select a component by its keys.
		const decoded = JSON.parse(String(b.write(recipe, again)))
		console.info(
			'CORE1201 parts ' +
				[
					b.componentType(),
					b.role().name(),
					c.role().name(),
					c.keys.size(),
					b.componentClass() != null
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 json ' +
				[
					decoded.material.item,
					decoded.product.item,
					// Select a component by its keys.
					b.checkValueHasChanged(value, again)
				].join('/') +
				' END'
		)
		const partial = { material: 'minecraft:diamond' }
		// Select a component by its keys.
		const prior = b.hasPriority(recipe, partial)
		c.hasPriority(keys => keys.contains('material'))
		console.info(
			'CORE1201 priority ' +
				[
					prior,
					// Select a component by its keys.
					b.hasPriority(recipe, serial),
					// Select a component by its keys.
					c.hasPriority(recipe, partial),
					// Select a component by its keys.
					c.hasPriority(recipe, {})
				].join('/') +
				' END'
		)
	})
})
```

## What it does

A builder containing material and product rejected an object with only material when checking priority. The copied builder's `hasPriority(keys => keys.contains('material'))` accepted that partial object and rejected an empty one. With the tested values, a string, string array, mapped string and named object received priority. A string and boolean pair and a boolean or string choice did not.
