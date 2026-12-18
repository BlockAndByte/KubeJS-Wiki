---
title: Read a color by name
topic_id: core.server.text-color-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-color-map.example
section: Server scripts
related:
  - core.server.text-join
  - core.server.text-click-page
  - core.server.text-format-get-rgb
  - core.server.text-format-get-argb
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
