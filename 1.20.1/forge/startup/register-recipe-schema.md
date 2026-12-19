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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/register-recipe-schema.js`

```javascript
// Register a schema under another ID.
StartupEvents.recipeSchemaRegistry(event => {
	const base = event.namespace('minecraft')
	const test = event.namespace('audit')
	const original = base.get('crafting_shapeless')
	// Register a schema under another ID.
	event.register(Utils.id('audit:boards'), original.schema)
	test.shaped('tool').shapeless('mix').special('other')
	console.info(
		'CORE1201 schema ' +
			[
				test.get('boards').schema === original.schema,
				test.get('tool').schema === base.get('crafting_shaped').schema,
				test.get('mix').schema === original.schema,
				test.get('other').id
			].join('/') +
			' END'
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
