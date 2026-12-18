---
title: Read a signed ARGB value
topic_id: core.server.text-format-get-argb
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-format-get-argb.example
section: Server scripts
related:
  - core.server.text-color-map
  - core.server.text-format-get-rgb
  - core.server.text-colors
  - core.server.iterate-text-components
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the rgba result in tint.
	const tint = Color.rgba(12, 34, 56, 128)
	console.info('text-format-get-argb ' + tint.argb)
})
```

## What it does

Includes the alpha channel of 128. The server prints the packed value as a signed integer, `-15982024`.
