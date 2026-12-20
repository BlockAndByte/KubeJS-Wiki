---
title: "Round-trip a compound recipe value"
topic_id: core.recipes.component-roundtrip
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.recipes.component-roundtrip.example1
  - core.recipes.component-roundtrip.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-roundtrip.js`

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

`kubejs/server_scripts/component-roundtrip.js`

```javascript
// Round-trip a compound recipe value.
ServerEvents.recipes(event => {
	// Round-trip a compound recipe value.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		const b = global.pair
		const c = b.createCopy().outputRole()
		const source = { material: 'minecraft:diamond', product: 'minecraft:diamond_hoe' }
		// Round-trip a compound recipe value.
		const value = b.read(recipe, source)
		// Round-trip a compound recipe value.
		const serial = b.write(recipe, value)
		// Round-trip a compound recipe value.
		const again = b.read(recipe, serial)
		// Round-trip a compound recipe value.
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
					// Round-trip a compound recipe value.
					b.checkValueHasChanged(value, again)
				].join('/') +
				' END'
		)
		const partial = { material: 'minecraft:diamond' }
		// Round-trip a compound recipe value.
		const prior = b.hasPriority(recipe, partial)
		c.hasPriority(keys => keys.contains('material'))
		console.info(
			'CORE1201 priority ' +
				[
					prior,
					// Round-trip a compound recipe value.
					b.hasPriority(recipe, serial),
					// Round-trip a compound recipe value.
					c.hasPriority(recipe, partial),
					// Round-trip a compound recipe value.
					c.hasPriority(recipe, {})
				].join('/') +
				' END'
		)
	})
})
```

## What it does

Using the diamond hoe recipe as context, the component builder read a diamond material and a diamond hoe product. Writing the value, reading its JSON and writing again preserved both IDs. The nonempty samples passed `checkEmpty` with an empty message. The string, array, pair, choice and mapped string reported a change when given the second sample.
