---
title: "Count required recipe arguments"
topic_id: core.startup.schema-arguments
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-arguments.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-arguments.js`

## Syntax

`s.minRequiredArguments()`

The first value on the `schema` line gives the number of required arguments. The next two count the input and output keys.

## Example

```javascript
// Count required recipe arguments.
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
	// Count required recipe arguments.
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

The vanilla shapeless recipe needs two arguments. One is the output and the other is the input ingredient list. The count describes schema keys, so adding ingredients to the list does not add required arguments.
