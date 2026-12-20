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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/pack-window-icons.js`

```javascript
// Set the game window icon.
let t = 0
ClientEvents.tick(event => {
	t++
	if (t === 28) {
		var icons = Client.window.kjs$loadIcons(new (Java.loadClass('java.util.ArrayList'))())
		var io = Java.loadClass('javax.imageio.ImageIO')
		var sizes = []
		icons.forEach(icon => {
			const stream = icon.get()
			try {
				const img = io['read(java.io.InputStream)'](stream)
				sizes.push(img.width + 'x' + img.height)
			} finally {
				stream.close()
			}
		})
		console.info('CORE1201 sizes ' + sizes.join('/') + ' END')
	}
})
```

## What it does

Place your PNG at `kubejs/config/packicon.png`. The client icon loader returned square PNGs at 16, 24, 32, 48, 128 and 256 pixels per side. These sizes came from decoding the six generated streams. The operating system can choose which one to show. With no custom pack icon, the icon loader returned the original list unchanged.
