---
title: "Normalize a recipe ID"
topic_id: core.startup.schema-normalize-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-normalize-id.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-normalize-id.js`

## Syntax

`Schema.normalizeId(id)`

Pass a namespaced recipe ID and read the `ids` line to compare prefixes.

## Example

```javascript
// Normalize a recipe ID.
StartupEvents.recipeSchemaRegistry(event => {
	// Look up the vanilla namespace.
	const ns = event.namespace('minecraft')
	// Select shapeless crafting.
	const t = ns.get('crafting_shapeless')
	// Inspect the schema behind the recipe type.
	const s = t.schema
	// Load the recipe ID normalization helper.
	const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
	console.info(
		'schema ' +
			[
				s.minRequiredArguments(),
				s.inputCount(),
				s.outputCount(),
				Object.keys(s.constructors()).length,
				s.uuid().equals(s.uuid()),
				t.getSerializer() != null
			].join('/')
	)
	console.info(
		'ids ' +
			[
				Schema.normalizeId('minecraft:stick'),
				Schema.normalizeId('kubejs:stone'),
				Schema.normalizeId('example:sky')
			].join('/')
	)
	// Choose a namespace for the comparison schema.
	const n = event.namespace('audit')
	// Normalize a recipe ID.
	n.registerBasic(
		'pair',
		event.components.outputItem().key('product'),
		event.components.inputItem().key('material')
	)
	// Read the schema with one output and one input.
	const pair = n.get('pair').schema
	console.info(
		'basic ' +
			[
				pair.minRequiredArguments(),
				pair.inputCount(),
				pair.outputCount(),
				Object.keys(pair.constructors()).length
			].join('/')
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.recipe.schema.RecipeSchema` with `Java.loadClass()`. Its `normalizeId()` stripped the `minecraft:` and `kubejs:` prefixes and left `example:sky` intact.
