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
  - core.server.text-format-get-rgb
  - core.server.text-format-get-argb
  - core.server.text-color
  - core.server.text-rgba
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Color.createMapped('red', 'red', 'blue')` Default, first value, second value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the create mapped result in color.
	// Default, first value, second value.
	const color = Color.createMapped('red', 'red', 'blue')
	console.info('text-color-map ' + color.toHexString())
})
```

## What it does

The named red color serialized as `#FFFF5555`.
