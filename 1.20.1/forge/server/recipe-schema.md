---
title: "Read the schema of a recipe"
topic_id: core.recipes.recipe-schema
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.recipe-schema.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-schema.js`

```javascript
// Read the schema of a recipe.
ServerEvents.recipes(event => {
	event.remove({ id: 'minecraft:flint_and_steel' })
	const recipe = event
		// Pass the result and ingredient list.
		.shapeless('minecraft:flint_and_steel', ['minecraft:iron_ingot', 'minecraft:flint'])
		.id('minecraft:flint_and_steel')
	recipe.setGroup('tools')
	const data = recipe.getAllValueMap()
	const view = recipe.getFromToString()
	console.info(
		'CORE1201 meta ' +
			[
				recipe.getOrCreateId(),
				recipe.getSchema() != null,
				recipe.getSerializationTypeFunction() != null,
				recipe.getGroup()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 values ' +
			[
				data.containsKey('ingredients'),
				data.containsKey('result'),
				view.includes('flint'),
				view.includes(' -> ')
			].join('/') +
			' END'
	)
})
```

## What it does

On the shapeless recipe, both `recipe.getSchema()` and `recipe.getSerializationTypeFunction()` returned objects. The assigned vanilla ID was available through `recipe.getOrCreateId()`. The diamond hoe reported the namespace minecraft, path diamond_hoe and type minecraft:crafting_shaped. Constructing a blank RecipeJS twice produced distinct objects. On the loaded pickaxe and plank recipes, `getType()` matched the registered serializer IDs `kubejs:shaped` and `kubejs:shapeless`. Both recipes had a schema and retained their `minecraft` recipe IDs. A new schema type with the same namespace, identifier and schema returned the registered crafting serializer. Both shaped and shapeless recipe classes could be constructed directly.
