---
layout: wiki
title: "Read a modifier by its ID"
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
		'Read a modifier by its ID = ' +
			(stack.getAttributeModifier('minecraft:attack_speed', 'minecraft:base_attack_speed') !=
				null)
	)
})
```

## What it does

The lookup pairs the attack speed attribute with the base attack speed modifier ID. The diamond hoe has this entry.
