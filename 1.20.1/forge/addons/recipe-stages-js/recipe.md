---
title: "Assign a stage to one recipe"
topic_id: addon.recipe-stages-js.recipe
kind: guide
addon_id: recipe-stages-js
section: Addons
folders:
  - server_scripts
examples:
  - addon.recipe-stages-js.recipe.example1
---

Requires [Recipe Stages JS 1.0.0](https://modrinth.com/mod/recipe-stages-js/version/5gqiOolt).

`kubejs/server_scripts/recipe-stages-js_recipe.js`

Recipe Stages JS 1.0.0 needs a resource fix on this Forge build. The stock file fails during startup. In the test launcher, a directory ahead of the game on the Java classpath supplied a copy of the bundled `recipestagesjs.refmap.json` named `recipestages.refmap.json`.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`RecipeStaging.stageRecipe(stage, target)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'farming'` | Stage a player needs to access the selected entries. |
| `target` | `'minecraft:diamond_hoe'` | Recipes restricted by the stage. |

Runs while recipes are being built.

`RecipeStaging.stageRecipe('farming', 'minecraft:diamond_hoe')` Assign the farming stage to the diamond hoe recipe.

## Example

```javascript
// Set a stage for the selected recipe.
ServerEvents.recipes(event => {
	// Assign the farming stage to the diamond hoe recipe.
	RecipeStaging.stageRecipe('farming', 'minecraft:diamond_hoe')
})
```

## What it does

The diamond hoe recipe returned `farming`. The stick recipe had no stage. In a crafting table, the result slot was empty until the player gained `farming`. Taking the hoe consumed a diamond. After removing the stage and refilling the grid, the result slot was empty again. This check used the addon’s own stage manager.
