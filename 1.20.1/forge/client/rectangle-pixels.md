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

`kubejs/client_scripts/rectangle-pixels.js`

## Syntax

`event.rectangle(x, y, z, width, height, color)`

Place two equal rectangles side by side. Sample pixels inside and outside the shared edge.

## Example

```javascript
// Position adjacent rectangles.
let t = 0,
	done = false
// Sample a HUD frame after the tick delay.
ClientEvents.paintScreen(event => {
	if (done || event.inventory || t < 26) return
	done = true
	// Load the screenshot helper.
	const Shot = Java.loadClass('net.minecraft.client.Screenshot')
	event.graphics.flush()
	// Enable blending for the background.
	event.blend(true)
	// Select the solid color shader.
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
		// Finish the background quad buffer.
		event.end()
	}
	// Disable blending after the background.
	event.blend(false)
	// Capture the rendered frame for pixel sampling.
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
			'colors ' +
				// Position adjacent rectangles.
				[rgb(15, 25), rgb(30, 25), rgb(45, 25), rgb(65, 25), rgb(30, 55)].join('/')
		)
	} finally {
		img.close()
	}
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	++t
})
```

## What it does

Two rectangles beginning at X coordinates 20 and 40 each occupied 20 units of width. Samples inside them showed red and green respectively. Samples on either side and below showed only the black background.
