---
title: Format an RGBA value
topic_id: core.server.text-rgba
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-rgba.example
section: Server scripts
related:
  - core.server.text-lore
  - core.server.text-literal
  - core.server.text-tag
  - core.server.text-icons-space
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the rgba result in color.
	const color = Color.rgba(12, 34, 56, 128)
	console.info(
		'text-rgba ' +
			[color.toString(), color.argb, color.rgb, color.serialize()].join(' / ')
	)
})
```

## What it does

Reads the packed values, string and serialized color for alpha 128. The RGB string, packed ARGB and serialized color matched the alpha 255 test. Do not rely on this example to produce partial transparency.
