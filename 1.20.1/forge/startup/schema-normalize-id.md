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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-normalize-id.js`

```javascript
// Normalize a recipe ID.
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
	// Normalize a recipe ID.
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

Load `dev.latvian.mods.kubejs.recipe.schema.RecipeSchema` with `Java.loadClass()`. Its `normalizeId()` stripped the `minecraft:` and `kubejs:` prefixes and left `example:sky` intact.
