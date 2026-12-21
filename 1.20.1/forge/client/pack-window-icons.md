---
title: "Set the game window icon"
topic_id: core.client.pack-window-icons
kind: guide
folders:
  - client_scripts
examples:
  - core.client.pack-window-icons.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/pack-window-icons.js`

Place your PNG at `kubejs/config/packicon.png`.

## Syntax

`Client.window.kjs$loadIcons(list)` reads icon streams. The client tick handler decodes them to check the dimensions.

## Example

```javascript
// Set the game window icon.
let t = 0
// Inspect the icon sizes at tick 28.
ClientEvents.tick(event => {
	t++
	if (t === 28) {
		var icons = Client.window.kjs$loadIcons(new (Java.loadClass('java.util.ArrayList'))())
		var io = Java.loadClass('javax.imageio.ImageIO')
		var sizes = []
		icons.forEach(icon => {
			// Open the icon stream.
			const stream = icon.get()
			try {
				// Decode the PNG for its dimensions.
				const img = io['read(java.io.InputStream)'](stream)
				sizes.push(img.width + 'x' + img.height)
			} finally {
				stream.close()
			}
		})
		console.info('sizes ' + sizes.join('/'))
	}
})
```

## What it does

The client icon loader returned square PNGs at 16, 24, 32, 48, 128 and 256 pixels per side. These sizes came from decoding the six generated streams. The operating system can choose which one to show. With no custom pack icon, the icon loader returned the original list unchanged.
