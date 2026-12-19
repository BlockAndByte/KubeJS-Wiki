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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-constructors.js`

```javascript
// Count recipe constructors.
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
	// Count recipe constructors.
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

Use `Object.keys(schema.constructors()).length`. The vanilla shapeless schema and the two-field custom schema each had one constructor.

## Issues

Calling `schema.constructors().size()` caused a class cast error. Rhino tried to look up the string key `size` in a map keyed by integers.
