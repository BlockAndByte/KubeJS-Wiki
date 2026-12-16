---
layout: wiki
title: "Read a color by name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the create mapped result in color.
	const color = Color.createMapped('red', 'red', 'blue')
	console.info('text-color-map ' + color.toHexString())
})
```

## What it does

The named red color serialized as `#FFFF5555`.
