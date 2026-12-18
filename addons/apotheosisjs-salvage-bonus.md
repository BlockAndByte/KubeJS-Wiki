---
layout: wiki
title: "Add a bonus to salvaging"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Salvage an affixed diamond chestplate at an Apotheosis salvaging table.

```javascript
// Keep the normal outputs and add a bonus for diamond chestplates.
ApothEvents.salvageItem(event => {
	if (event.input.id === 'minecraft:diamond_chestplate') {
		// Add two sticks to the table output.
		event.addOutput(Item.of('minecraft:stick', 2))
	}
})
```

## What it does

The salvaging table consumed the chestplate and produced two sticks alongside the normal output.
