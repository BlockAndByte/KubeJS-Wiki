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

## Syntax

`event.addRecipe(recipe, flag).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `recipe` | Deserialized recipe to add after initialization. |
| `flag` | `true` | With `logAddedRecipes` enabled, `true` adds the `[json]` marker to the log entry. With `false` the marker is absent. Both values registered the recipe. |
| `id` | `'minecraft:diamond_hoe'` | Sets the recipe identifier. |

`recipe.afterLoaded()`

Pass the deserialized recipe after calling `recipe.afterLoaded()`. The example passes `true` and assigns the vanilla ID to the returned recipe.

## Examples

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
	// Remove the original hoe recipe before reusing its ID.
	event.remove({ id: 'minecraft:diamond_hoe' })
	// Choose the vanilla shaped recipe function.
	const type = event.getRecipeFunction('minecraft:crafting_shaped')
	// Parse the two-column diamond hoe pattern.
	const json = JsonIO.parseRaw(
		'{"type":"minecraft:crafting_shaped","pattern":["DD"," S"," S"],"key":{"D":{"item":"minecraft:diamond"},"S":{"item":"minecraft:stick"}},"result":{"item":"minecraft:diamond_hoe"}}'
	)
	// Add a deserialized shaped recipe.
	const recipe = global.shapedSchema.deserialize(type, null, json)
	recipe.afterLoaded()
	// Add a deserialized shaped recipe.
	const added = event.addRecipe(recipe, true).id('minecraft:diamond_hoe')
	console.info(
		'added ' +
			[added === recipe, added.getId(), added.getType()].join('/')
	)
})
// Inspect the recipe after the server has loaded it.
ServerEvents.loaded(event => {
	// Look up the restored diamond hoe recipe.
	const r = event.server.recipeManager.byKey(Utils.id('minecraft:diamond_hoe')).get()
	console.info(
		'recipe ' +
			[
				r.getResultItem(event.server.registryAccess()).id,
				r.width,
				r.height,
				r.ingredients.size(),
				r.ingredients.get(1).test(Item.of('minecraft:diamond')),
				r.ingredients.get(5).test(Item.of('minecraft:stick')),
				r.ingredients.get(2).isEmpty()
			].join('/')
	)
})
```

## What it does

The shaped schema from the startup registry read the vanilla diamond hoe pattern. After `recipe.afterLoaded()`, `event.addRecipe(recipe, true)` returned that recipe. Assigning the original ID restored the two-column, three-row recipe with diamonds across the top and sticks down the right.
