---
layout: wiki
title: "Check an identifier type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-id-key ' +
			(ID.isKey(ID.mc('diamond_hoe')) +
				' / ' +
				ID.isKey('minecraft:diamond_hoe') +
				' / ' +
				ID.isKey(5))
	)
})
```

## What it does

Both the identifier and its string form pass the key check. A number fails.
