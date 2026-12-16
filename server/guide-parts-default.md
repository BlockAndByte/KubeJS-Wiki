---
layout: wiki
title: "Read a tool’s base speed modifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info('Read a tools base speed modifier = ' + stack.getBaseAttackSpeed())
})
```

## What it does

The diamond hoe reports `0` for this getter. The value belongs to the item, not the player’s total speed.
