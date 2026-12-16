---
layout: wiki
title: "Read a packed RGB value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the rgba result in tint.
	const tint = Color.rgba(12, 34, 56, 128)
	console.info('text-format-get-rgb ' + tint.getRgb())
})
```

## What it does

Packs red 12, green 34 and blue 56 into `795192`. The alpha channel is omitted.
