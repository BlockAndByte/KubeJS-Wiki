---
layout: wiki
title: "Compare item keys"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Compare a direct item key and a key obtained from a stack supplier.

```javascript
// Compare two ways to identify an item when a player joins.
PlayerEvents.loggedIn(event => {
	// Resolve a key from the item ID.
	const byId = AEKeyHelper.item('minecraft:stick').get()
	// Resolve a key from a supplied stack.
	const byStack = AEKeyHelper.ofItem(() => Item.of('minecraft:stick')).get()
	console.info('Same stick key ' + byId.equals(byStack))
})
```

## What it does

The two keys identify the same item. This comparison does not register a storage cell.
