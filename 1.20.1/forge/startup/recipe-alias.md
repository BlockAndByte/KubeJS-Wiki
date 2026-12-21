---
title: "Define a recipe alias"
topic_id: core.startup.recipe-alias
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.recipe-alias.example1
---

Save this in `kubejs/startup_scripts/recipe-alias.js`. Restart the server.

## Syntax

`event['mapRecipe(java.lang.String,java.lang.String)'](alias, type)`

The first string names the alias. The second identifies the recipe type. This startup script registers the alias without adding a recipe.

## Example

```javascript
// Register an alias while schemas are being built.
StartupEvents.recipeSchemaRegistry(event => {
	// Pass the new alias name and the shapeless serializer ID.
	event['mapRecipe(java.lang.String,java.lang.String)']('makeSteel', 'minecraft:crafting_shapeless')
})
```

## What it does

Use the alias through `event.recipes.makeSteel` in a server recipe callback. It accepts the shapeless result and ingredients. The test registered one flint and steel recipe.

## Issues

> Calling `event.mapRecipe` directly was ambiguous with either a string or a ResourceLocation as the second argument. Specify the exact signature as shown. The alias is unavailable directly on `event`.
