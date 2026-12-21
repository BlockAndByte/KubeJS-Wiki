---
title: "Register a schema under another ID"
topic_id: core.startup.register-recipe-schema
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-recipe-schema.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/register-recipe-schema.js`

## Syntax

`event.register(id, schema)`

Supply a resource ID and the existing schema to register. Compare the first value on the `schema` line.

## Example

```javascript
// Register a schema under another ID.
StartupEvents.recipeSchemaRegistry(event => {
	// Find the vanilla recipe namespace.
	const base = event.namespace('minecraft')
	// Select the namespace for the new entries.
	const test = event.namespace('audit')
	// Reuse the vanilla shapeless recipe schema.
	const original = base.get('crafting_shapeless')
	// Register a schema under another ID.
	event.register(Utils.id('audit:boards'), original.schema)
	test.shaped('tool').shapeless('mix').special('other')
	console.info(
		'schema ' +
			[
				test.get('boards').schema === original.schema,
				test.get('tool').schema === base.get('crafting_shaped').schema,
				test.get('mix').schema === original.schema,
				test.get('other').id
			].join('/')
	)
	// Register a schema under another ID.
	event['mapRecipe(java.lang.String,net.minecraft.resources.ResourceLocation)'](
		'boards',
		Utils.id('minecraft:crafting_shapeless')
	)
})
```

## What it does

Passing a resource ID and an existing schema to `event.register()` preserved the schema object under the new name. This check covers registration only. The working recipe alias uses the existing vanilla serializer.
