---
title: "Add a smithing recipe"
topic_id: core.recipes.add-smithing
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smithing.example1
---

Save this in `kubejs/server_scripts/add-smithing.js`. Restart Minecraft and open a world.

## Syntax

`event.smithing(output, template, base, addition).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:netherite_hoe'` | The resulting tool. |
| `template` | `'minecraft:netherite_upgrade_smithing_template'` | The upgrade template. |
| `base` | `'minecraft:diamond_hoe'` | The tool to upgrade. |
| `addition` | `'minecraft:netherite_ingot'` | The ingot used for the upgrade. |
| `id` | `'kubejs:sample_smithing'` | Sets the recipe identifier. |

## Example

```javascript
// Add a smithing recipe when recipes load.
ServerEvents.recipes(event => {
	// Give the output, upgrade template, base tool and addition in that order.
	event.smithing(
		'minecraft:netherite_hoe',
		'minecraft:netherite_upgrade_smithing_template',
		'minecraft:diamond_hoe',
		'minecraft:netherite_ingot'
	).id('kubejs:sample_smithing')
})
```

## What it does

The new recipe produces a netherite hoe. Its ID is `kubejs:sample_smithing`. The vanilla recipe stays available.
