---
title: Build an RGBA color
topic_id: core.server.text-color
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-color.example
section: Server scripts
related:
  - core.server.text-click-run
  - core.server.text-icons-actions
  - core.server.text-icons-arithmetic
  - core.server.text-icons-components
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the rgba result in color.
	const color = Color.rgba(12, 34, 56, 255)
	console.info(
		'text-color ' +
			[
				color.argb,
				color.rgb,
				color.fireworkRGB,
				color.toHexString(),
				color.serialize(),
				color.createTextColor().serialize()
			].join(' / ')
	)
})
```

## What it does

Converts the four channels to packed values, hexadecimal text and a Minecraft text color. The opaque color serialized as `#0C2238`.
