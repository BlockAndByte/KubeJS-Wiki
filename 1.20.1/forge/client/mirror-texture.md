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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/mirror-texture.js`

```javascript
// Mirror a texture horizontally.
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
		// Mirror a texture horizontally.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		event.end()
	}
	event.blend(false)
	event.blend(true)
	event.setPositionColorTextureShader()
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
		event.end()
	}
	event.blend(false)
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
			'CORE1201 texture ' + [n > 0, blank > 0, mirror, scale].join('/') + ' END'
		)
	} finally {
		img.close()
	}
})
```

## What it does

In the textured rectangle call, reverse the horizontal texture coordinates from 0 and 1 to 1 and 0. Each sample of the diamond hoe then matched the opposite column. A double-size rectangle preserved the original colors at the centers of the enlarged texels.
