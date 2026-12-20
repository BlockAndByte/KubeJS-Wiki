---
title: "Replace a compound component output"
topic_id: core.recipes.component-output
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.recipes.component-output.example1
  - core.recipes.component-output.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-output.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	const parts = event.components
	const Components = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.RecipeComponent'
	)
	// Prepare the startup bindings for this example.
	global.pair = Components.builder(
		parts.inputItem().key('material'),
		parts.outputItem().key('product')
	)
})
```

`kubejs/server_scripts/component-output.js`

```javascript
// Replace a compound component output.
ServerEvents.recipes(event => {
	// Replace a compound component output.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		const b = global.pair
		// Replace a compound component output.
		const value = b.read(recipe, {
			material: 'minecraft:diamond',
			product: 'minecraft:diamond_hoe'
		})
		const before = [
			// Replace a compound component output.
			b.isInput(recipe, value, 'minecraft:diamond'),
			// Replace a compound component output.
			b.isInput(recipe, value, 'minecraft:stick'),
			// Replace a compound component output.
			b.isOutput(recipe, value, 'minecraft:diamond_hoe'),
			// Replace a compound component output.
			b.isOutput(recipe, value, 'minecraft:iron_hoe')
		]
		// Pass the recipe filter, old input and replacement.
		const mid = b.replaceInput(recipe, value, 'minecraft:diamond', 'minecraft:iron_ingot')
		// Pass the recipe filter, old result and replacement.
		const after = b.replaceOutput(
			recipe,
			mid,
			'minecraft:diamond_hoe',
			'minecraft:iron_hoe'
		)
		// Replace a compound component output.
		const data = JSON.parse(String(b.write(recipe, after)))
		console.info('CORE1201 matches ' + before.join('/') + ' END')
		console.info(
			'CORE1201 replaced ' +
				[
					data.material.item,
					data.product.item,
					// Replace a compound component output.
					b.checkValueHasChanged(value, after)
				].join('/') +
				' END'
		)
	})
})
```

## What it does

The product matched the diamond hoe and rejected the iron hoe before replacement. Calling `replaceOutput()` changed the product to an iron hoe. The component reported that the value had changed. An item, array, choice, mapped value and named field all matched and replaced a diamond hoe with an iron hoe. A pair built with `and()` and a boolean left the diamond hoe unchanged. An output entry matched the diamond hoe and rejected the iron hoe until the replacement ran.
