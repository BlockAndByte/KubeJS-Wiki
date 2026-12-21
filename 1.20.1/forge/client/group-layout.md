---
title: "Scale a group of screen objects"
topic_id: core.client.group-layout
kind: guide
folders:
  - client_scripts
examples:
  - core.client.group-layout.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/group-layout.js`

## Syntax

`scale: 2`

Apply the scale to the screen group. The child position is measured from the group origin.

## Example

```javascript
// Scale a group of screen objects.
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
		// Scale a group of screen objects.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		// Finish the background quad buffer.
		event.end()
	}
	// Disable blending after the background.
	event.blend(false)
	for (var id of ['cluster', 'caption']) {
		var obj = Painter.getObject(id)
		obj.preDraw(event)
		obj['draw(dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS)'](event)
	}
	event.graphics.flush()
	// Capture the rendered frame for pixel sampling.
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Scale a group of screen objects.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		var a = 0,
			b = 0,
			equal = true
		for (var j = 0; j < 10; j++)
			for (var i = 0; i < 24; i++) {
				// Scale a group of screen objects.
				var one = rgb(i + 70, j + 12)
				// Scale a group of screen objects.
				var two = rgb(i + 70, j + 26)
				if (one !== '0,0,0') a++
				if (two !== '0,0,0') b++
				if (one !== two) equal = false
			}
		console.info(
			'layout ' +
				[
					// Scale a group of screen objects.
					rgb(17, 17),
					// Scale a group of screen objects.
					rgb(22, 22),
					// Scale a group of screen objects.
					rgb(33, 33),
					// Scale a group of screen objects.
					rgb(40, 24),
					// Scale a group of screen objects.
					rgb(48, 24),
					a > 0,
					b > 0,
					equal
				].join('/')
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
		"cluster": {
			"type": "screen_group",
			"x": 10,
			"y": 10,
			"scale": 2,
			"children": {
				"mark": {
					"type": "rectangle",
					"x": 5,
					"y": 5,
					"w": 8,
					"h": 8,
					"color": "#FF00FF00"
				},
				"hidden": {
					"type": "rectangle",
					"visible": false,
					"x": 17,
					"y": 5,
					"w": 8,
					"h": 8,
					"color": "#FFFF0000"
				}
			}
		},
		"caption": {
			"type": "text",
			"textLines": [
				"Oak",
				"Oak"
			],
			"lineSpacing": 14,
			"x": 70,
			"y": 12,
			"shadow": false,
			"color": "#FFFFFFFF"
		}
	})
})
```

## What it does

A screen group at (10, 10) with scale 2 placed its child at (20, 20) when the child offset was (5, 5). Scaling affected the size of the child as well as its offset.
