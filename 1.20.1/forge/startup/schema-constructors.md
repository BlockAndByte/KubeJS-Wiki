---
title: "Count recipe constructors"
topic_id: core.startup.schema-constructors
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-constructors.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-constructors.js`

## Syntax

`Object.keys(s.constructors()).length`

Read the fourth value on the `schema` and `basic` lines to compare the vanilla and custom constructors.

## Example

```javascript
// Count recipe constructors.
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
	// Count recipe constructors.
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

Use `Object.keys(schema.constructors()).length`. The vanilla shapeless schema and the two-field custom schema each had one constructor.

## Issues

> Calling `schema.constructors().size()` caused a class cast error. Rhino tried to look up the string key `size` in a map keyed by integers.
