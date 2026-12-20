---
title: "Replace a compound component input"
topic_id: core.recipes.component-input
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.recipes.component-input.example1
  - core.recipes.component-input.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-input.js`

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

`kubejs/server_scripts/component-input.js`

```javascript
// Replace a compound component input.
ServerEvents.recipes(event => {
	// Replace a compound component input.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		const b = global.pair
		// Replace a compound component input.
		const value = b.read(recipe, {
			material: 'minecraft:diamond',
			product: 'minecraft:diamond_hoe'
		})
		const before = [
			// Replace a compound component input.
			b.isInput(recipe, value, 'minecraft:diamond'),
			// Replace a compound component input.
			b.isInput(recipe, value, 'minecraft:stick'),
			// Replace a compound component input.
			b.isOutput(recipe, value, 'minecraft:diamond_hoe'),
			// Replace a compound component input.
			b.isOutput(recipe, value, 'minecraft:iron_hoe')
		]
		// Supply the recipe and current value, then the input to match and its replacement.
		const mid = b.replaceInput(recipe, value, 'minecraft:diamond', 'minecraft:iron_ingot')
		// Supply the recipe and current value, then the output to match and its replacement.
		const after = b.replaceOutput(
			recipe,
			mid,
			'minecraft:diamond_hoe',
			'minecraft:iron_hoe'
		)
		// Replace a compound component input.
		const data = JSON.parse(String(b.write(recipe, after)))
		console.info('matches ' + before.join('/'))
		console.info(
			'replaced ' +
				[
					data.material.item,
					data.product.item,
					// Replace a compound component input.
					b.checkValueHasChanged(value, after)
				].join('/')
		)
	})
})
```

## What it does

In a two-key component, `isInput()` matched the diamond and rejected a stick. The `replaceInput()` call changed the serialized material to an iron ingot. This check operated on the component value only. An item, array, choice, mapped value and named field matched a diamond and ignored an iron ingot. Replacing the diamond yielded iron. A pair built with `and()` and a boolean left the diamond unchanged. A RecipeComponentValue holding a diamond matched the diamond, rejected an iron ingot and matched the ingot after replacement.
