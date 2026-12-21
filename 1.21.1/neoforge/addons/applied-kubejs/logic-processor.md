---
title: "Press a logic processor"
topic_id: addon.applied-kubejs.logic-processor
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.logic-processor.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_logic-processor.js`. Restart Minecraft.

## Syntax

`AE2Recipes.inscriber(event, mode, middle, top, bottom, result, id)` lists the center slot before the two outside slots.

## Example

```javascript
// Replace an existing machine recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the original recipe by its exact ID.
	event.remove({ id: 'ae2:inscriber/logic_processor' })
	// Pass the recipe event, press mode, middle redstone, top circuit, bottom silicon, finished processor and new recipe ID.
	AE2Recipes.inscriber(event, 'press', 'minecraft:redstone', 'ae2:printed_logic_processor', 'ae2:printed_silicon', 'ae2:logic_processor', 'kubejs:inscriber/logic_processor')
})
```

## What it does

The replacement inscriber recipe registered in press mode with redstone between a printed logic circuit and printed silicon. Its output was a logic processor.
