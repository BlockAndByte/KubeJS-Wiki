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
  - core.server.text-color
  - core.server.text-color-map
  - core.server.text-format-get-rgb
  - core.server.text-format-get-argb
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
	const color = Color.rgba(12, 34, 56, 128)
	console.info(
		'text-rgba ' +
			[color.toString(), color.argb, color.rgb, color.serialize()].join(' / ')
	)
})
```

## What it does

Reads the packed values, string and serialized color for alpha 128. The RGB string, packed ARGB and serialized color matched the alpha 255 test. Do not rely on this example to produce partial transparency.
