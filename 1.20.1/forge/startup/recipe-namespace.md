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

`kubejs/startup_scripts/recipe-namespace.js`

## Syntax

`event.namespace(name)`

Look up `minecraft` for the original schema and `audit` for the new entries.

## Example

```javascript
// Look up a recipe namespace.
StartupEvents.recipeSchemaRegistry(event => {
	// Find the vanilla recipe namespace.
	const base = event.namespace('minecraft')
	// Select the namespace for the new entries.
	const test = event.namespace('audit')
	// Reuse the vanilla shapeless recipe schema.
	const original = base.get('crafting_shapeless')
	// Look up a recipe namespace.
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
	// Look up a recipe namespace.
	event['mapRecipe(java.lang.String,net.minecraft.resources.ResourceLocation)'](
		'boards',
		Utils.id('minecraft:crafting_shapeless')
	)
})
```

## What it does

Inside the registry callback, `event.namespace('minecraft').get('crafting_shapeless').schema` returned the vanilla shapeless schema. The namespace helpers `shaped()`, `shapeless()` and `special()` registered entries under new names. A separate schema event exposed its components and created a namespace in an initially empty map.
