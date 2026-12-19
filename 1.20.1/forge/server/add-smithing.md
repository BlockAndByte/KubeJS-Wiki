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

```javascript
// Register a smithing recipe.
ServerEvents.recipes(event => {
	// Give the result, template, base item and addition in that order.
	event.smithing('minecraft:netherite_hoe', 'minecraft:netherite_upgrade_smithing_template', 'minecraft:diamond_hoe', 'minecraft:netherite_ingot').id('kubejs:upgrade')
})
```

## What it does

A netherite upgrade template, a diamond hoe and a netherite ingot matched and produced one netherite hoe. Replacing the template with dirt failed.
