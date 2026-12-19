---
title: "Position adjacent rectangles"
topic_id: core.client.rectangle-pixels
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rectangle-pixels.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/rectangle-pixels.js`

```javascript
// Position adjacent rectangles.
let t = 0,
	done = false
ClientEvents.paintScreen(event => {
	if (done || event.inventory || t < 26) return
	done = true
	const Shot = Java.loadClass('net.minecraft.client.Screenshot')
	event.graphics.flush()
	event.blend(true)
	event.setPositionColorShader()
	event['beginQuads(boolean)'](false)
	try {
		// Position adjacent rectangles.
		event.rectangle(10, 10, 0, 80, 60, -16777216)
		// Position adjacent rectangles.
		event.rectangle(20, 20, 0, 20, 20, -65536)
		// Position adjacent rectangles.
		event.rectangle(40, 20, 0, 20, 20, -16711936)
	} finally {
		event.end()
	}
	event.blend(false)
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Position adjacent rectangles.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		console.info(
			'CORE1201 colors ' +
				// Position adjacent rectangles.
				[rgb(15, 25), rgb(30, 25), rgb(45, 25), rgb(65, 25), rgb(30, 55)].join('/') +
				' END'
		)
	} finally {
		img.close()
	}
})
```

## What it does

Two rectangles beginning at X coordinates 20 and 40 each occupied 20 units of width. Samples inside them showed red and green respectively. Samples on either side and below showed only the black background.
