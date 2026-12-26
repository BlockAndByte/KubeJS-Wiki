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
  - core.server.text-format-firework
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Color.rgba(red, green, blue, alpha)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `red` | `12` | Intensity of the red channel. |
| `green` | `34` | Intensity of the green channel. |
| `blue` | `56` | Intensity of the blue channel. |
| `alpha` | `128` | Opacity of the colour. |

Runs when the server finishes loading.

`Color.rgba(12, 34, 56, 128)` Red, green, blue, alpha.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Red, green, blue, alpha.
	const tint = Color.rgba(12, 34, 56, 128)
	console.info('text-format-get-argb ' + tint.argb)
})
```

## What it does

The example passes alpha `128`, but the server returns `-15982024`. Written as `0xFF0C2238`, the leading byte is `FF` (255). The packed result matches the opaque sample.
