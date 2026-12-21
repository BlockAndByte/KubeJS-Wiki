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

## Syntax

`NS.getMappedRecipes().get('tiles')`

Register `tiles` at startup. The server callback compares the mapped ID and the two recipe functions.

## Examples

`kubejs/startup_scripts/recipe-mapping-lookup.js`

```javascript
// Prepare the startup bindings for this example.
StartupEvents.recipeSchemaRegistry(event => {
	// Load the factory registration class.
	const Registry = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.RecipeComponentFactoryRegistryEvent'
	)
	// Load the option-based component wrapper.
	const Dynamic = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.schema.DynamicRecipeComponent'
	)
	// Describe the boolean text option.
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	// Read the available component factories.
	const c = event.components
	// Use a string when text is true.
	const a = c.anyString()
	// Use a boolean otherwise.
	const b = c.bool()
	// Create the factory registry.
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
		'choice ' +
			[
				c.word() === a,
				c.choose({ text: true }) === a,
				c.choose({ text: false }) === b,
				dynamic.desc().build() === '{text: boolean}'
			].join('/')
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
	// Load the namespace class for the alias lookup.
	const NS = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeNamespace')
	// Look up the serializer ID mapped to tiles.
	const id = NS.getMappedRecipes().get('tiles')
	console.info(
		'alias ' +
			[
				id,
				NS.getAll().get('minecraft').get(id.path).id,
				event.recipes.tiles === event.recipes.minecraft.crafting_shaped
			].join('/')
	)
})
```

## What it does

RecipeNamespace.getMappedRecipes() mapped the tiles alias to minecraft:crafting_shaped. The alias under event.recipes and the fully qualified shaped function referred to the same function.
