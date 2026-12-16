---
layout: wiki
title: "Check possible item stack values"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond')
	console.info(
		'stack-like ' +
			[stack, 'minecraft:diamond', 3, null].map(v => Item.isItemStackLike(v)).join(', ')
	)
})
```

## What it does

Returns `true` for the constructed item stack and `false` for a string ID, a number and `null`.
