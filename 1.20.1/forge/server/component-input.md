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

## Syntax

`b.replaceInput(recipe, value, match, replacement)`

Supply the recipe context, component value, diamond to match and iron ingot to substitute.

## Examples

`kubejs/startup_scripts/component-input.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the item component factories.
	const parts = event.components
	// Load the component class that builds the pair.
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
		// Use the material and product fields declared at startup.
		const b = global.pair
		// Replace a compound component input.
		const value = b.read(recipe, {
			material: 'minecraft:diamond',
			product: 'minecraft:diamond_hoe'
		})
		// Compare two inputs and two outputs before changing either field.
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

The original material matched a diamond and rejected a stick. After replacement, the serialized material was an iron ingot. The script works on a component value without replacing the loaded recipe.
