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

## Syntax

`b.createCopy().outputRole()`

Copy the builder from the startup script before changing its role. Read the `parts` line.

## Examples

`kubejs/startup_scripts/component-copy.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the input and output component factories.
	const parts = event.components
	// Load the builder for a two-field component.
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
		// Reuse the material and product builder from startup.
		const b = global.pair
		// Change the role on a copy only.
		const c = b.createCopy().outputRole()
		// Supply a diamond input and a diamond hoe output.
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
			'parts ' +
				[
					b.componentType(),
					b.role().name(),
					c.role().name(),
					c.keys.size(),
					b.componentClass() != null
				].join('/')
		)
		console.info(
			'json ' +
				[
					decoded.material.item,
					decoded.product.item,
					// Copy a recipe component builder.
					b.checkValueHasChanged(value, again)
				].join('/')
		)
		// Omit the product to test a partial match.
		const partial = { material: 'minecraft:diamond' }
		// Copy a recipe component builder.
		const prior = b.hasPriority(recipe, partial)
		c.hasPriority(keys => keys.contains('material'))
		console.info(
			'priority ' +
				[
					prior,
					// Copy a recipe component builder.
					b.hasPriority(recipe, serial),
					// Copy a recipe component builder.
					c.hasPriority(recipe, partial),
					// Copy a recipe component builder.
					c.hasPriority(recipe, {})
				].join('/')
		)
	})
})
```

## What it does

The original builder kept its input role. The copy had the output role and retained both the material and product keys.
