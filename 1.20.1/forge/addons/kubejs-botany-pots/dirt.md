---
title: "Recreate the dirt soil recipe"
topic_id: addon.kubejs-botany-pots.dirt
kind: guide
addon_id: kubejs-botany-pots
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-botany-pots.dirt.example1
---

Requires [KubeJS Botany Pots 1.2.2](https://www.curseforge.com/minecraft/mc-mods/kubejs-botany-pots/files/4920458).

`kubejs/server_scripts/kubejs-botany-pots_dirt.js`

## Syntax

`event.recipes.botanypots.soil(ingredient, display, categories).growthModifier(growthModifier).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:dirt'` | Ingredient to match. |
| `display` | `{ block: 'minecraft:dirt' }` | Block representation shown for this soil. |
| `categories` | `['dirt']` | Soil groups that accept the block. |
| `growthModifier` | `1` | Multiplier applied to the growth rate. |
| `id` | `'kubejs:soil'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.botanypots.soil(ingredient, display, categories)` sets the soil input, the block to display and the soil categories. `.growthModifier(1)` sets the growth modifier.

## Example

```javascript
// Restore the default dirt soil recipe under a new ID.
ServerEvents.recipes(event => {
	// Remove the original dirt recipe.
	event.remove({ id: 'botanypots:minecraft/soil/dirt' })
	// Use dirt as the input and displayed block, and assign the dirt soil category.
	event.recipes.botanypots.soil('minecraft:dirt', { block: 'minecraft:dirt' }, ['dirt']).growthModifier(1).id('kubejs:soil')
})
```

## What it does

The soil recipe loaded with a display object containing a block ID. The original recipe ID was absent.
