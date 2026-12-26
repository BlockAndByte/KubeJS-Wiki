---
title: "Assign a stage to several items"
topic_id: addon.recipe-stages-js.items
kind: guide
addon_id: recipe-stages-js
section: Addons
folders:
  - server_scripts
examples:
  - addon.recipe-stages-js.items.example1
---

Requires [Recipe Stages JS 1.0.0](https://modrinth.com/mod/recipe-stages-js/version/5gqiOolt).

`kubejs/server_scripts/recipe-stages-js_items.js`

Recipe Stages JS 1.0.0 needs a resource fix on this Forge build. The stock file fails during startup. In the test launcher, a directory ahead of the game on the Java classpath supplied a copy of the bundled `recipestagesjs.refmap.json` named `recipestages.refmap.json`.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`RecipeStaging.stageItems(stage, target)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'travel'` | Stage a player needs to access the selected entries. |
| `target` | `['minecraft:iron_boots', 'minecraft:diamond_boots']` | Items restricted by the stage. |

Runs while recipes are being built.

`RecipeStaging.stageItems('travel', ['minecraft:iron_boots', 'minecraft:diamond_boots'])` Assign the travel stage to both boot items.

## Example

```javascript
// Set a stage for the selected items.
ServerEvents.recipes(event => {
	// Assign the travel stage to both boot items.
	RecipeStaging.stageItems('travel', ['minecraft:iron_boots', 'minecraft:diamond_boots'])
})
```

## What it does

Both pairs of boots returned `travel`. The stick had no stage.
