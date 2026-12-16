---
layout: wiki
title: "Check for a specific modifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info(
		'Check for a specific modifier = ' +
			stack.hasAttributeModifier('minecraft:attack_speed', 'minecraft:base_attack_speed')
	)
})
```

## What it does

The diamond hoe returns `true` for this combination of attribute and modifier ID.
