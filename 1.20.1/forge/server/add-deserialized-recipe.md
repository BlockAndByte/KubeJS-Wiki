---
title: "Add a deserialized shaped recipe"
topic_id: core.server.add-deserialized-recipe
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.add-deserialized-recipe.example1
  - core.server.add-deserialized-recipe.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/add-deserialized-recipe.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	global.shapedSchema = event.namespace('minecraft').get('crafting_shaped').schema
})
```

`kubejs/server_scripts/add-deserialized-recipe.js`

```javascript
// Add a deserialized shaped recipe.
ServerEvents.recipes(event => {
	event.remove({ id: 'minecraft:diamond_hoe' })
	const type = event.getRecipeFunction('minecraft:crafting_shaped')
	const json = JsonIO.parseRaw(
		'{"type":"minecraft:crafting_shaped","pattern":["DD"," S"," S"],"key":{"D":{"item":"minecraft:diamond"},"S":{"item":"minecraft:stick"}},"result":{"item":"minecraft:diamond_hoe"}}'
	)
	// Add a deserialized shaped recipe.
	const recipe = global.shapedSchema.deserialize(type, null, json)
	recipe.afterLoaded()
	// Add a deserialized shaped recipe.
	const added = event.addRecipe(recipe, true).id('minecraft:diamond_hoe')
	console.info(
		'CORE1201 added ' +
			[added === recipe, added.getId(), added.getType()].join('/') +
			' END'
	)
})
ServerEvents.loaded(event => {
	const r = event.server.recipeManager.byKey(Utils.id('minecraft:diamond_hoe')).get()
	console.info(
		'CORE1201 recipe ' +
			[
				r.getResultItem(event.server.registryAccess()).id,
				r.width,
				r.height,
				r.ingredients.size(),
				r.ingredients.get(1).test(Item.of('minecraft:diamond')),
				r.ingredients.get(5).test(Item.of('minecraft:stick')),
				r.ingredients.get(2).isEmpty()
			].join('/') +
			' END'
	)
})
```

## What it does

The shaped schema from the startup registry read the vanilla diamond hoe pattern. After `recipe.afterLoaded()`, `event.addRecipe(recipe, true)` returned that recipe. Assigning the original ID restored the two-column, three-row recipe with diamonds across the top and sticks down the right.
