---
title: Check whether a JEI category exists
topic_id: addon.kubejei.kubejei-category-check
kind: guide
addon_id: kubejei
folders:
  - client_scripts
examples:
  - addon.kubejei.kubejei-category-check.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Check the crafting category once after JEI becomes available. This client example uses internal classes from JEI 29.54.0.123 and KubeJEI 2.0.0.

## Syntax

Wait for `optionalJeiRuntime` to contain a runtime. Then call `types.findOptional(id)` and check `.present` before using the category.

## Example

```javascript
let checkedCrafting = false

// Wait until the player and JEI are ready.
ClientEvents.tick(event => {
	if (checkedCrafting || !Client.player) return

	// Read the current JEI runtime without forcing it to start.
	const runtime = Java.loadClass('mezz.jei.common.Internal').optionalJeiRuntime
	if (runtime.empty) return

	// Use the category lookup helper provided by KubeJEI.
	const Types = Java.loadClass('zank.mods.kube_jei.impl.helper.RecipeTypeHelper')
	// Build the category lookup from the active JEI helpers.
	const types = new Types(runtime.get().jeiHelpers)

	// Check the vanilla crafting category without assuming it exists.
	const crafting = types.findOptional('minecraft:crafting')
	console.info('Crafting category available ' + crafting.present)
	checkedCrafting = true
})
```

## What it does

Prints `Crafting category available true` once in the client log. A missing category returns an empty optional. A category can exist even if a particular recipe is hidden.
