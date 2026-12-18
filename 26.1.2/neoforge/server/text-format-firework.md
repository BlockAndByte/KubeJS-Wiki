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
  - core.server.iterate-text-components
  - core.server.text-translatable
  - core.server.text-translate
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the rgba result in tint.
	const tint = Color.rgba(12, 34, 56, 128)
	console.info('text-format-firework ' + tint.fireworkRGB)
})
```

## What it does

Returns `795192` for this color. Use the exact capitalization `getFireworkRGB()`.
