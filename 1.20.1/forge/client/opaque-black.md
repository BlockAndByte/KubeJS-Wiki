---
title: "Draw an opaque black rectangle"
topic_id: core.client.opaque-black
kind: guide
folders:
  - client_scripts
examples:
  - core.client.opaque-black.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/opaque-black.js`

## Syntax

`color: '#FF000000'`

Use an eight-digit color with a full alpha byte. Compare all three samples over white.

## Example

```javascript
// Draw an opaque black rectangle.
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
		// Draw an opaque black rectangle.
		event.rectangle(5, 5, 0, 114, 70, -1)
	} finally {
		// Finish the background quad buffer.
		event.end()
	}
	// Disable blending after the background.
	event.blend(false)
	var opacity = []
	for (var id of ['six', 'eight', 'number']) {
		var obj = Painter.getObject(id)
		obj.preDraw(event)
		obj['draw(dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS)'](event)
		opacity.push((obj.color.getInt(event) >>> 24) & 255)
	}
	// Capture the rendered frame for pixel sampling.
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Draw an opaque black rectangle.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		console.info(
			'blacks ' +
				// Draw an opaque black rectangle.
				[rgb(15, 18), rgb(35, 18), rgb(55, 18), rgb(75, 18), opacity.join(',')].join(
					'/'
				)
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
		"six": {
			"type": "rectangle",
			"x": 10,
			"y": 10,
			"w": 15,
			"h": 15,
			"color": "#000000"
		},
		"eight": {
			"type": "rectangle",
			"x": 30,
			"y": 10,
			"w": 15,
			"h": 15,
			"color": "#FF000000"
		},
		"number": {
			"type": "rectangle",
			"x": 50,
			"y": 10,
			"w": 15,
			"h": 15,
			"color": -16777216
		}
	})
})
```

## What it does

Use `#FF000000` or the signed integer `-16777216` for an opaque black Painter rectangle. Both produced black pixels over a white background.

## Issues

> The six-digit value `#000000` produced alpha zero. The background stayed white where the rectangle should have appeared.
