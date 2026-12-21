---
title: Set fire crafting output bounds
topic_id: addon.kubejs-enderio.enderio-fire-count
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-fire-count.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the count range and chance for a fire crafting result.

## Syntax

`FireCraftingResult.of(stack, min, max, chance)` Supply the result stack, lower and upper counts and chance as a fraction.

## Example

```javascript
// Run once on the first player tick after the script loads.
let firecountChecked = false

// Read the count range and chance for a fire crafting result.
PlayerEvents.tick(event => {
	if (firecountChecked) return
	firecountChecked = true
	// Set a minimum of two and a maximum of six.
	// Result, minimum count, maximum count, chance.
	const output = FireCraftingResult.of(Item.of('minecraft:bone_meal'), 2, 6, 0.5)
	console.info('Fire bounds ' + output.minCount() + '/' + output.maxCount() + '/' + output.chance())
})
```

## What it does

The result keeps both count limits and the 50% chance. No blocks or items are changed.
