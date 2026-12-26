---
title: "Handle an item used on a block"
topic_id: addon.kubejs-tfc.handle-an-item-used-on-a-block
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.handle-an-item-used-on-a-block.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_handle-an-item-used-on-a-block.js`. Restart Minecraft.

## Syntax

`event.register(ingredient, target, action)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:apple'` | Ingredient to match. |
| `target` | `'blocks'` | Selects the target of the call. |
| `action` | `(stack, context) => { … }` | Handles the action callback. |

`register(ingredient, target, action)` limits the callback to the chosen item and interaction target.

## Example

```javascript
// Handle an apple used on a block.
TFCEvents.interactions(event => {
	// Supply the ingredient, target and action to run.
	event.register('minecraft:apple', 'blocks', (stack, context) => {
		global.appleUsed = stack.id
		return 'success'
	})
})
```

## What it does

TFC returned success for an apple used on a block. An air interaction and a quartz item did not match. The test called the interaction handler directly.
