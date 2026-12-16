---
layout: wiki
title: "Set a filled map’s color component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:filled_map', { 'minecraft:map_color': 795192 })
	console.info(
		'Set a filled maps color component = ' + (stack.get('minecraft:map_color') != null)
	)
})
```

## What it does

Adds the packed color value 795192 to a filled map. The presence check returns `true`.
