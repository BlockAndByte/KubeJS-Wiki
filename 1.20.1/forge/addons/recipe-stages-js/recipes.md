---
title: "Assign a stage to several recipes"
topic_id: addon.recipe-stages-js.recipes
kind: guide
addon_id: recipe-stages-js
section: Addons
folders:
  - server_scripts
examples:
  - addon.recipe-stages-js.recipes.example1
---

Requires [Recipe Stages JS 1.0.0](https://modrinth.com/mod/recipe-stages-js/version/5gqiOolt).

`kubejs/server_scripts/recipe-stages-js_recipes.js`

Recipe Stages JS 1.0.0 needs a resource fix on this Forge build. The stock file fails during startup. In the test launcher, a directory ahead of the game on the Java classpath supplied a copy of the bundled `recipestagesjs.refmap.json` named `recipestages.refmap.json`.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`RecipeStaging.stageRecipes(stage, target)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'mining'` | Stage a player needs to access the selected entries. |
| `target` | `['minecraft:iron_pickaxe', 'minecraft:diamond_pickaxe']` | Recipes restricted by the stage. |

Runs while recipes are being built.

`RecipeStaging.stageRecipes('mining', ['minecraft:iron_pickaxe', 'minecraft:diamond_pickaxe'])` Assign the mining stage to both pickaxe recipes.

## Example

```javascript
// Set a stage for the selected recipes.
ServerEvents.recipes(event => {
	// Assign the mining stage to both pickaxe recipes.
	RecipeStaging.stageRecipes('mining', ['minecraft:iron_pickaxe', 'minecraft:diamond_pickaxe'])
})
```

## What it does

Both pickaxe recipes returned `mining`. The stick recipe had no stage.
