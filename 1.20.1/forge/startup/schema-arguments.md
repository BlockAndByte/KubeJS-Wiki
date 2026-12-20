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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-arguments.js`

```javascript
// Count required recipe arguments.
StartupEvents.recipeSchemaRegistry(event => {
	const ns = event.namespace('minecraft')
	const t = ns.get('crafting_shapeless')
	const s = t.schema
	const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
	console.info(
		'CORE1201 schema ' +
			[
				s.minRequiredArguments(),
				s.inputCount(),
				s.outputCount(),
				Object.keys(s.constructors()).length,
				s.uuid().equals(s.uuid()),
				t.getSerializer() != null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 ids ' +
			[
				Schema.normalizeId('minecraft:stick'),
				Schema.normalizeId('kubejs:stone'),
				Schema.normalizeId('example:sky')
			].join('/') +
			' END'
	)
	const n = event.namespace('audit')
	// Count required recipe arguments.
	n.registerBasic(
		'pair',
		event.components.outputItem().key('product'),
		event.components.inputItem().key('material')
	)
	const pair = n.get('pair').schema
	console.info(
		'CORE1201 basic ' +
			[
				pair.minRequiredArguments(),
				pair.inputCount(),
				pair.outputCount(),
				Object.keys(pair.constructors()).length
			].join('/') +
			' END'
	)
})
```

## What it does

Inside the schema registry callback, use `event.namespace('minecraft').get('crafting_shapeless').schema`. Its `minRequiredArguments()` returned 2. Both `inputCount()` and `outputCount()` returned 1. Constructing a `RecipeSchema` with one required key and one optional key produced two keys and one required argument. The second constructor accepted the recipe class, its factory and a single required key. The supplied factory created a recipe. A recipe component map used the key object itself. A second key with the same name returned the fallback. Two maps using the original key compared equal until one value changed.
