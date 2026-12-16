---
layout: wiki
title: "Copy enchantments"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe').enchant('minecraft:unbreaking', 2)
	// Create the item stack used below.
	const copy = Item.of('minecraft:iron_hoe').enchant(hoe.getEnchantments())
	console.info('copy ' + copy.toItemString())
})
```

## What it does

The iron hoe received Unbreaking II from the diamond hoe.
