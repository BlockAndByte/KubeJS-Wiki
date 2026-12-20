---
title: "Look up a recipe namespace"
topic_id: core.startup.recipe-namespace
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.recipe-namespace.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/recipe-namespace.js`

```javascript
// Look up a recipe namespace.
StartupEvents.recipeSchemaRegistry(event => {
	const base = event.namespace('minecraft')
	const test = event.namespace('audit')
	const original = base.get('crafting_shapeless')
	// Look up a recipe namespace.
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
	// Look up a recipe namespace.
	event['mapRecipe(java.lang.String,net.minecraft.resources.ResourceLocation)'](
		'boards',
		Utils.id('minecraft:crafting_shapeless')
	)
})
```

## What it does

Inside the registry callback, `event.namespace('minecraft').get('crafting_shapeless').schema` returned the vanilla shapeless schema. The namespace helpers `shaped()`, `shapeless()` and `special()` registered entries under new names. A separate schema event exposed its components and created a namespace in an initially empty map.
