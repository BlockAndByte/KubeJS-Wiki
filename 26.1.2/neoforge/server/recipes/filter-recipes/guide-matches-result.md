---
title: Check whether a recipe produces an item
topic_id: core.server.guide-matches-result
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-result.example
section: Server scripts
related:
  - core.server.guide-matches-input
  - core.server.exclude-recipe-matches
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.hasOutput(context, item)` checks the result in the recipe’s match context.

`ServerEvents.recipes(callback)`

Runs while recipes are being built.

`event.findRecipes({ id: 'minecraft:glass' })` Find the minecraft:glass recipe.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Load the RecipeMatchContext$Impl Java class.
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.filter.RecipeMatchContext$Impl')
	// Create the context object used below.
	const context = new Match(recipe)
	console.info(
		'Check whether a recipe produces an item (result) = ' +
			// Context, ingredient to match.
			recipe.hasOutput(context, 'minecraft:glass')
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Load the RecipeMatchContext$Impl Java class.
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.filter.RecipeMatchContext$Impl')
	// Create the context object used below.
	const context = new Match(recipe)
	console.info(
		'Check whether a recipe produces an item (sand) = ' +
			// Context, ingredient to match.
			recipe.hasOutput(context, 'minecraft:sand')
	)
})
```

## What it does

Creates a match context for the glass recipe. Glass matches as the result and sand does not. The table shows the same check with other vanilla recipes.

| Recipe | Item checked | Match |
| --- | --- | --- |
| Diamond pickaxe | diamond pickaxe | true |
| Diamond pickaxe | dirt | false |
| Diamond chestplate | diamond chestplate | true |
| Diamond chestplate | dirt | false |
| Diamond hoe | diamond hoe | true |
| Diamond hoe | dirt | false |
| Bread | bread | true |
| Bread | dirt | false |
| Crafting table | crafting table | true |
| Crafting table | dirt | false |
| Torch | torch | true |
| Torch | dirt | false |
| Iron block | iron block | true |
| Iron block | dirt | false |
| Bowl | bowl | true |
| Bowl | dirt | false |

## Compare vanilla outputs

Use the recipe ID in `findRecipes`. The last two columns show what `hasOutput` returns for different items in the same recipe.

| Recipe ID | Returns `true` | Returns `false` |
| --- | --- | --- |
| `minecraft:chest` | `minecraft:chest` | `minecraft:barrel` |
| `minecraft:furnace` | `minecraft:furnace` | `minecraft:dispenser` |
| `minecraft:oak_planks` | `minecraft:oak_planks` | `minecraft:birch_planks` |
| `minecraft:stick` | `minecraft:stick` | `minecraft:cobblestone` |
| `minecraft:copper_ingot_from_smelting_raw_copper` | `minecraft:copper_ingot` | `minecraft:copper_nugget` |
| `minecraft:iron_ingot_from_smelting_raw_iron` | `minecraft:iron_ingot` | `minecraft:iron_nugget` |

[Check which ingredients these recipes accept](guide-matches-input.md)
