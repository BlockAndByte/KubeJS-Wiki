---
title: Read the firework color value
topic_id: core.server.text-format-firework
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-format-firework.example
section: Server scripts
related:
  - core.server.text-colors
  - core.server.text-format-get-argb
  - core.server.text-format-get-rgb
  - core.server.text-color-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Color.rgba(12, 34, 56, 128)` Red, green, blue, alpha.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Red, green, blue, alpha.
	const tint = Color.rgba(12, 34, 56, 128)
	console.info('text-format-firework ' + tint.fireworkRGB)
})
```

## What it does

Returns `795192` for this color. Use the exact capitalization `fireworkRGB` for this property.
