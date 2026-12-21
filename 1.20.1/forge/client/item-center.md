---
title: "Align an item with a texture"
topic_id: core.client.item-center
kind: guide
folders:
  - client_scripts
examples:
  - core.client.item-center.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/item-center.js`

## Syntax

`type: 'item'`

Position the item by its center and the texture by its upper left corner. Compare the samples at the same relative offsets.

## Example

```javascript
// Align an item with a texture.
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
		// Align an item with a texture.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		// Finish the background quad buffer.
		event.end()
	}
	// Disable blending after the background.
	event.blend(false)
	for (var id of ['atlas', 'texture', 'item', 'block']) {
		var obj = Painter.getObject(id)
		obj.preDraw(event)
		obj['draw(dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS)'](event)
	}
	event.graphics.flush()
	// Capture the rendered frame for pixel sampling.
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Align an item with a texture.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		var count = 0,
			same = true,
			item = true,
			stone = 0
		for (var j = 0; j < 16; j++)
			for (var i = 0; i < 16; i++) {
				// Align an item with a texture.
				var p = x => rgb(x + i + 0.5, j + 12.5)
				if (p(12) !== '0,0,0') count++
				if (p(12) !== p(36)) same = false
				if ((p(12) === '0,0,0') !== (p(60) === '0,0,0')) item = false
				if (p(84) !== '0,0,0') stone++
			}
		console.info(
			'sprites ' +
				[count > 0, same, item, stone > count, stone < 256].join('/')
		)
	} finally {
		img.close()
	}
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	++t
	// Prepare the objects before sampling the frame.
	if (t === 12) Painter.paint({
		"atlas": {
			"type": "atlas_texture",
			"texture": "minecraft:item/diamond_hoe",
			"x": 12,
			"y": 12,
			"w": 16,
			"h": 16
		},
		"texture": {
			"type": "rectangle",
			"texture": "minecraft:textures/item/diamond_hoe.png",
			"x": 36,
			"y": 12,
			"w": 16,
			"h": 16
		},
		"item": {
			"type": "item",
			"item": "minecraft:diamond_hoe",
			"x": 68,
			"y": 20,
			"w": 16,
			"h": 16,
			"overlay": false
		},
		"block": {
			"type": "item",
			"item": "minecraft:stone",
			"x": 92,
			"y": 20,
			"w": 16,
			"h": 16,
			"overlay": false
		}
	})
})
```

## What it does

For a 16 by 16 diamond hoe icon, position the Painter item at the center of the intended area. The item at (68, 20) matched the shape of the texture beginning at (60, 12). The atlas sprite and the direct texture had identical colors across all 256 samples.
