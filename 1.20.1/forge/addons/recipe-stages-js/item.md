---
title: "Assign a stage to one item"
topic_id: addon.recipe-stages-js.item
kind: guide
addon_id: recipe-stages-js
section: Addons
folders:
  - server_scripts
examples:
  - addon.recipe-stages-js.item.example1
---

Requires [Recipe Stages JS 1.0.0](https://modrinth.com/mod/recipe-stages-js/version/5gqiOolt).

`kubejs/server_scripts/recipe-stages-js_item.js`

Recipe Stages JS 1.0.0 needs a resource fix on this Forge build. The stock file fails during startup. In the test launcher, a directory ahead of the game on the Java classpath supplied a copy of the bundled `recipestagesjs.refmap.json` named `recipestages.refmap.json`.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`RecipeStaging.stageItem(stage, target)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'armor'` | Stage a player needs to access the selected entries. |
| `target` | `'minecraft:diamond_chestplate'` | Items restricted by the stage. |

Runs while recipes are being built.

`RecipeStaging.stageItem('armor', 'minecraft:diamond_chestplate')` Assign the armor stage to a diamond chestplate.

## Example

```javascript
// Set a stage for the selected item.
ServerEvents.recipes(event => {
	// Assign the armor stage to a diamond chestplate.
	RecipeStaging.stageItem('armor', 'minecraft:diamond_chestplate')
})
```

## What it does

The diamond chestplate returned `armor`. The stick had no stage.
