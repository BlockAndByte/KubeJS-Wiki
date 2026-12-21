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

## Syntax

`b.write(recipe, value)`

Supply the diamond hoe recipe as context and the decoded component as the value. Read the `json` line.

## Examples

`kubejs/startup_scripts/component-roundtrip.js`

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

`kubejs/server_scripts/component-roundtrip.js`

```javascript
// Round-trip a compound recipe value.
ServerEvents.recipes(event => {
	// Round-trip a compound recipe value.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		// Reuse the material and product builder from startup.
		const b = global.pair
		// Change the role on a copy only.
		const c = b.createCopy().outputRole()
		// Supply a diamond input and a diamond hoe output.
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
					// Round-trip a compound recipe value.
					b.checkValueHasChanged(value, again)
				].join('/')
		)
		// Omit the product to test a partial match.
		const partial = { material: 'minecraft:diamond' }
		// Round-trip a compound recipe value.
		const prior = b.hasPriority(recipe, partial)
		c.hasPriority(keys => keys.contains('material'))
		console.info(
			'priority ' +
				[
					prior,
					// Round-trip a compound recipe value.
					b.hasPriority(recipe, serial),
					// Round-trip a compound recipe value.
					c.hasPriority(recipe, partial),
					// Round-trip a compound recipe value.
					c.hasPriority(recipe, {})
				].join('/')
		)
	})
})
```

## What it does

Writing the component, reading it back and writing it again preserved the diamond material and diamond hoe product IDs.
