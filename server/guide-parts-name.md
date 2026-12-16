---
layout: wiki
title: "Set an item name at creation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:stick', { 'minecraft:item_name': 'Garden marker' })
	console.info('Set an item name at creation = ' + stack.getHoverName().getString())
})
```

## What it does

The temporary stick’s hover name reads `Garden marker`.
