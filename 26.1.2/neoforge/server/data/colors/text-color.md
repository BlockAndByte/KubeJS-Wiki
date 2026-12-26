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
  - core.server.text-color-map
  - core.server.text-rgba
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
| `alpha` | `255` | Opacity of the colour. |

Runs when the server finishes loading.

`Color.rgba(12, 34, 56, 255)` Red, green, blue, alpha.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Red, green, blue, alpha.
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
