---
layout: wiki
title: "Find a creative tab"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-tab ' +
			Utils.findCreativeTab('minecraft:tools_and_utilities').getDisplayName().getString()
	)
})
```

## What it does

Reads the display name of the tools and utilities tab on the server.
