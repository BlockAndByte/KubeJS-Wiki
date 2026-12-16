---
layout: wiki
title: "Check an enchantment level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe').enchant('minecraft:unbreaking', 2)
	console.info(
		'enchant ' +
			hoe.hasEnchantment('minecraft:unbreaking', 2) +
			' ' +
			hoe.hasEnchantment('minecraft:unbreaking', 3) +
			' ' +
			hoe.getEnchantments()
	)
})
```

## What it does

The hoe received Unbreaking II. The check for level two returned true and the check for level three returned false.
