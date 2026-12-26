---
title: "Upgrade a diamond hoe"
topic_id: core.recipes.add-smithing
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smithing.example1
---

Save this in `kubejs/server_scripts/add-smithing.js`. Start the server.

## Syntax

`event.smithing(output, template, base, addition).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:netherite_hoe'` | The item or stack produced by the recipe. |
| `template` | `'minecraft:netherite_upgrade_smithing_template'` | The smithing template. |
| `base` | `'minecraft:diamond_hoe'` | The item to upgrade. |
| `addition` | `'minecraft:netherite_ingot'` | The material used for the upgrade. |
| `id` | `'kubejs:upgrade'` | Sets the recipe identifier. |

`.id('kubejs:upgrade')` — Sets the recipe ID.

## Example

```javascript
// Register a smithing recipe.
ServerEvents.recipes(event => {
	// Give the result, template, base item and addition in that order.
	event.smithing('minecraft:netherite_hoe', 'minecraft:netherite_upgrade_smithing_template', 'minecraft:diamond_hoe', 'minecraft:netherite_ingot').id('kubejs:upgrade')
})
```

## What it does

This script adds a recipe under a new ID and leaves the vanilla recipe in place. A netherite upgrade template, a diamond hoe and a netherite ingot matched and produced one netherite hoe. Replacing the template with dirt failed.
