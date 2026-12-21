---
title: Check whether a recipe uses an ingredient
topic_id: core.server.guide-matches-input
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-input.example
section: Server scripts
related:
  - core.server.guide-matches-result
  - core.server.exclude-recipe-matches
  - core.server.guide-matches-input-sand
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.hasInput(context, ingredient)` checks one ingredient against the recipe in its match context.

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
		'Check whether a recipe uses an ingredient (input) = ' +
			// Context, ingredient to match.
			recipe.hasInput(context, 'minecraft:sand')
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
		'Check whether a recipe uses an ingredient (wrong) = ' +
			// Context, ingredient to match.
			recipe.hasInput(context, 'minecraft:glass')
	)
})
```

## What it does

Creates a match context for the glass recipe. Sand matches as an input and glass does not. The table shows the same check with other vanilla recipes.

| Recipe | Item checked | Match |
| --- | --- | --- |
| Diamond pickaxe | diamond | true |
| Diamond pickaxe | stick | true |
| Diamond chestplate | diamond | true |
| Diamond chestplate | stick | false |
| Diamond hoe | stick | true |
| Diamond hoe | diamond | true |
| Bread | wheat | true |
| Bread | sugar | false |
| Crafting table | oak planks | true |
| Crafting table | spruce planks | true |
| Torch | coal | true |
| Torch | stick | true |
| Iron block | iron ingot | true |
| Iron block | gold ingot | false |
| Bowl | oak planks | true |
| Bowl | spruce planks | true |

## More vanilla inputs

To check another recipe, use its ID in `findRecipes` and the ingredient in `hasInput`. Each pair below returned `true`.

| Recipe ID | Ingredient |
| --- | --- |
| `minecraft:chest` | `minecraft:oak_planks` |
| `minecraft:furnace` | `minecraft:cobblestone` |
| `minecraft:oak_planks` | `minecraft:oak_log` |
| `minecraft:stick` | `minecraft:oak_planks` |
| `minecraft:copper_ingot_from_smelting_raw_copper` | `minecraft:raw_copper` |
| `minecraft:iron_ingot_from_smelting_raw_iron` | `minecraft:raw_iron` |

[Check the output of each recipe](guide-matches-result.md)
