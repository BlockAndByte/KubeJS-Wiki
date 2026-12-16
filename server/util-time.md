---
layout: wiki
title: "Read the system clock"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-time ' +
			((Utils.getSystemTime() > 0) +
				' / ' +
				Utils.isWrapped(Item.of('minecraft:stick')) +
				' / ' +
				Utils.isWrapped('stick'))
	)
})
```

## What it does

The system time was positive. `isWrapped` returned false for both the stick stack and the plain string in this callback.
