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

## Syntax

`c.hasPriority(predicate)`

The predicate receives the available field names. The copy requires only `material`. Read the `priority` line.

## Examples

`kubejs/startup_scripts/component-priority.js`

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

`kubejs/server_scripts/component-priority.js`

```javascript
// Select a component by its keys.
ServerEvents.recipes(event => {
	// Select a component by its keys.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		// Reuse the material and product builder from startup.
		const b = global.pair
		// Change the role on a copy only.
		const c = b.createCopy().outputRole()
		// Supply a diamond input and a diamond hoe output.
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
					// Select a component by its keys.
					b.checkValueHasChanged(value, again)
				].join('/')
		)
		// Omit the product to test a partial match.
		const partial = { material: 'minecraft:diamond' }
		// Select a component by its keys.
		const prior = b.hasPriority(recipe, partial)
		c.hasPriority(keys => keys.contains('material'))
		console.info(
			'priority ' +
				[
					prior,
					// Select a component by its keys.
					b.hasPriority(recipe, serial),
					// Select a component by its keys.
					c.hasPriority(recipe, partial),
					// Select a component by its keys.
					c.hasPriority(recipe, {})
				].join('/')
		)
	})
})
```

## What it does

The original builder rejected a value missing `product`. The copy accepted a value with only `material` but rejected an empty object.
