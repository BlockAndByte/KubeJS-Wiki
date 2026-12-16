---
layout: wiki
title: "Read a signed ARGB value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the rgba result in tint.
	const tint = Color.rgba(12, 34, 56, 128)
	console.info('text-format-get-argb ' + tint.getArgb())
})
```

## What it does

Includes the alpha channel of 128. The server prints the packed value as a signed integer, `-15982024`.
