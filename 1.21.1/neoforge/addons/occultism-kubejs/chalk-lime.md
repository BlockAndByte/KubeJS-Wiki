---
title: "Purify lime chalk in spirit fire"
topic_id: addon.occultism-kubejs.chalk-lime
kind: guide
addon_id: occultism-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.chalk-lime.example1
---

Requires [Occultism KubeJS 1.21.1-neoforge-1.11.0](overview.md).

Save this in `kubejs/server_scripts/occultism-kubejs_chalk-lime.js`. Restart Minecraft.

## Syntax

`event.recipes.occultism.spirit_fire(result, ingredient).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'occultism:chalk_lime'` | Item or stack produced by the recipe. |
| `ingredient` | `'occultism:chalk_lime_impure'` | Ingredient to match. |
| `id` | `'kubejs:spirit_fire/chalk_lime'` | Recipe ID used to look up or replace this recipe. |

`spirit_fire(result, ingredient)` puts the purified item first.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'occultism:spirit_fire/chalk_lime' })
	// Specify purified lime chalk as the result and impure lime chalk as the ingredient.
	event.recipes.occultism.spirit_fire('occultism:chalk_lime', 'occultism:chalk_lime_impure').id('kubejs:spirit_fire/chalk_lime')
})
```

## What it does

The replacement spirit fire recipe registered impure lime chalk as its input and lime chalk as its output.
