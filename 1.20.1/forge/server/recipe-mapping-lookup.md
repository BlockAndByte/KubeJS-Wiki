---
title: "Look up a mapped recipe function"
topic_id: core.server.recipe-mapping-lookup
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.recipe-mapping-lookup.example1
  - core.server.recipe-mapping-lookup.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/recipe-mapping-lookup.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	const Registry = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.RecipeComponentFactoryRegistryEvent'
	)
	const Dynamic = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.DynamicRecipeComponent'
	)
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	const c = event.components
	const a = c.anyString()
	const b = c.bool()
	const registry = new Registry(c)
	// Prepare the startup bindings for this example.
	registry.register('word', a)
	// Prepare the startup bindings for this example.
	const dynamic = new Dynamic(T.object().add('text', T.BOOLEAN), (cx, scope, args) =>
		args.text ? a : b
	)
	// Prepare the startup bindings for this example.
	registry.registerDynamic('choose', dynamic)
	console.info(
		'CORE1201 choice ' +
			[
				c.word() === a,
				c.choose({ text: true }) === a,
				c.choose({ text: false }) === b,
				dynamic.desc().build() === '{text: boolean}'
			].join('/') +
			' END'
	)
	// Prepare the startup bindings for this example.
	event['mapRecipe(java.lang.String,java.lang.String)'](
		'tiles',
		'minecraft:crafting_shaped'
	)
})
```

`kubejs/server_scripts/recipe-mapping-lookup.js`

```javascript
// Look up a mapped recipe function.
ServerEvents.recipes(event => {
	const NS = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeNamespace')
	const id = NS.getMappedRecipes().get('tiles')
	console.info(
		'CORE1201 alias ' +
			[
				id,
				NS.getAll().get('minecraft').get(id.path).id,
				event.recipes.tiles === event.recipes.minecraft.crafting_shaped
			].join('/') +
			' END'
	)
})
```

## What it does

RecipeNamespace.getMappedRecipes() mapped the tiles alias to minecraft:crafting_shaped. The alias under event.recipes and the fully qualified shaped function referred to the same function.
