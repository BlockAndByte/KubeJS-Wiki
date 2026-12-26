---
title: Global object
topic_id: core.scripting.global
kind: concept
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.scripting.global.example
section: Scripting basics
related:
  - core.scripting.beans
  - core.scripting.persistent-data
  - core.scripting.headers
---

Store an item ID on `global` during startup, then use it to change a vanilla recipe. This example makes the stick recipe accept birch planks instead of every item in the planks tag.

Save both files, then restart Minecraft so the shared value is initialized before the recipe event runs. Later changes to the server recipe script can be applied with `/reload`. Changing the startup file requires another restart.

## Syntax

`StartupEvents.postInit(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `StartupEvents.postInit` fires. |

`event.replaceInput(filter, original, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:stick' }` | Selects the recipes this call applies to. |
| `original` | `'#minecraft:planks'` | The value to match in the selected recipes. |
| `replacement` | `ingredient` | The new value to use in its place. |

Sets the shared ingredient ID at the end of startup, before the server recipe callback reads it.

## Store the item

Save this file as `kubejs/startup_scripts/global-ingredient.js`.

```javascript
// Prepare the shared ingredient after startup initialization.
StartupEvents.postInit(event => {
	// Store the birch planks item ID for the server recipe script.
	global.stickIngredient = 'minecraft:birch_planks'
})
```

The shared value is the item ID `minecraft:birch_planks`. The item stack is created in the recipe callback, where item components are ready.

## Use it in a recipe modification

Save this file as `kubejs/server_scripts/stick-recipe.js`.

```javascript
// Narrow the vanilla stick recipe to birch planks.
ServerEvents.recipes(event => {
	// Build the ingredient from the item ID stored by the startup script.
	const ingredient = Item.of(global.stickIngredient)
	// Replace the planks tag with the prepared birch planks ingredient.
	// Filter, original, replacement.
	event.replaceInput({ id: 'minecraft:stick' }, '#minecraft:planks', ingredient)
})
```

## Recipe preview

{% include recipes.html ids="sticks_birch_only" %}

## What it does

Two birch planks placed vertically still produce four sticks. Oak planks no longer match this particular recipe. The output and the vanilla recipe ID remain unchanged.

The startup file supplies the value and the server file reads it. This example checks that startup-to-server use. It does not establish disk persistence for globals or synchronization to another client.

[Replace a recipe input](../server/recipes/change-recipes/replace-recipe-input.md) or [compare global values with persistent data](persistent-data.md).
