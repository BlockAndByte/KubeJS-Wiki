---
layout: wiki
title: "Choose the string overload for an item lookup"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'stack-find-string ' +
			Item['findItem(java.lang.String)']('minecraft:diamond_hoe').getOrThrow().toString()
	)
})
```

## What it does

The explicit Java signature returns a result containing the item directly. The unwrapped item prints `minecraft:diamond_hoe`.
