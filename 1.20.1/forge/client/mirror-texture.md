---
title: "Mirror a texture horizontally"
topic_id: core.client.mirror-texture
kind: guide
folders:
  - client_scripts
examples:
  - core.client.mirror-texture.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/mirror-texture.js`

## Syntax

`event.rectangle(x, y, z, width, height, color, u0, v0, u1, v1)`

Reverse the two U coordinates while keeping V unchanged to flip the image horizontally.

## Example

```javascript
// Mirror a texture horizontally.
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
		// Mirror a texture horizontally.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		// Finish the background quad buffer.
		event.end()
	}
	// Disable blending after the background.
	event.blend(false)
	// Enable blending for the texture.
	event.blend(true)
	// Choose the textured shader.
	event.setPositionColorTextureShader()
	// Bind the hoe texture.
	event.setShaderTexture('minecraft:textures/item/diamond_hoe.png')
	event['beginQuads(boolean)'](true)
	try {
		// Mirror a texture horizontally.
		event.rectangle(10, 10, 0, 16, 16, -1, 0, 0, 1, 1)
		// Mirror a texture horizontally.
		event.rectangle(40, 10, 0, 16, 16, -1, 1, 0, 0, 1)
		// Mirror a texture horizontally.
		event.rectangle(70, 10, 0, 32, 32, -1, 0, 0, 1, 1)
	} finally {
		// Finish the textured quads.
		event.end()
	}
	// Disable blending after drawing.
	event.blend(false)
	// Capture the rendered frame for pixel sampling.
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Mirror a texture horizontally.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		var mirror = true,
			scale = true,
			n = 0,
			blank = 0
		for (var j = 0; j < 16; j++)
			for (var i = 0; i < 16; i++) {
				// Mirror a texture horizontally.
				var v = rgb(10 + i + 0.5, 10 + j + 0.5)
				if (v === '0,0,0') blank++
				else n++
				// Mirror a texture horizontally.
				if (v !== rgb(55 - i + 0.5, 10 + j + 0.5)) mirror = false
				// Mirror a texture horizontally.
				if (v !== rgb(71 + 2 * i, 11 + 2 * j)) scale = false
			}
		console.info(
			'texture ' + [n > 0, blank > 0, mirror, scale].join('/')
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

In the textured rectangle call, reverse the horizontal texture coordinates from 0 and 1 to 1 and 0. Each sample of the diamond hoe then matched the opposite column. A double-size rectangle preserved the original colors at the centers of the enlarged texels.
