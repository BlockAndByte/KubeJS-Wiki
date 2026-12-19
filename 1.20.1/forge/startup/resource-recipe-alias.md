---
title: "Map a recipe alias by resource ID"
topic_id: core.startup.resource-recipe-alias
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.resource-recipe-alias.example1
---

Save this in `kubejs/startup_scripts/resource-recipe-alias.js`. Restart the server.

```javascript
// Define a recipe alias at startup.
StartupEvents.recipeSchemaRegistry(event=>{
	// Map the name boards to the resource ID for shapeless crafting.
	event['mapRecipe(java.lang.String,net.minecraft.resources.ResourceLocation)']('boards',Utils.id('minecraft:crafting_shapeless'))
})
```

## What it does

Use `event.recipes.boards('4x minecraft:birch_planks', ['#minecraft:birch_logs'])` inside a server recipe callback after registering this alias. The resource ID selects the vanilla shapeless serializer.
