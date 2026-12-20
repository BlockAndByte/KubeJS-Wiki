---
title: "Copy a recipe component builder"
topic_id: core.recipes.component-copy
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.recipes.component-copy.example1
  - core.recipes.component-copy.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-copy.js`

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

`kubejs/server_scripts/component-copy.js`

```javascript
// Copy a recipe component builder.
ServerEvents.recipes(event => {
	// Copy a recipe component builder.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		const b = global.pair
		const c = b.createCopy().outputRole()
		const source = { material: 'minecraft:diamond', product: 'minecraft:diamond_hoe' }
		// Copy a recipe component builder.
		const value = b.read(recipe, source)
		// Copy a recipe component builder.
		const serial = b.write(recipe, value)
		// Copy a recipe component builder.
		const again = b.read(recipe, serial)
		// Copy a recipe component builder.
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
					// Copy a recipe component builder.
					b.checkValueHasChanged(value, again)
				].join('/') +
				' END'
		)
		const partial = { material: 'minecraft:diamond' }
		// Copy a recipe component builder.
		const prior = b.hasPriority(recipe, partial)
		c.hasPriority(keys => keys.contains('material'))
		console.info(
			'CORE1201 priority ' +
				[
					prior,
					// Copy a recipe component builder.
					b.hasPriority(recipe, serial),
					// Copy a recipe component builder.
					c.hasPriority(recipe, partial),
					// Copy a recipe component builder.
					c.hasPriority(recipe, {})
				].join('/') +
				' END'
		)
	})
})
```

## What it does

The two-key input builder retained its input role after `createCopy().outputRole()` assigned the output role to the copy. The copy retained both keys. `RecipeComponentBuilderMap` accepted a builder, a key array or a holder array when the constructor signature was selected explicitly. All three produced two holders. Copying holders preserved oak when the source value changed to stone. The builder checks the change flag on the second object. Two independently decoded objects with different strings reported no change. Replacing ingredients and the result through the builder set the flag.
