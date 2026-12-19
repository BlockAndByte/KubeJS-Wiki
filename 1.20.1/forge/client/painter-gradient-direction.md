---
title: "Choose a gradient direction"
topic_id: core.client.painter-gradient-direction
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-gradient-direction.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painter-gradient-direction.js`

```javascript
// Choose a gradient direction.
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
		// Choose a gradient direction.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		event.end()
	}
	event.blend(false)
	for (var id of ['background', 'tile', 'stripe', 'fade']) {
		var obj = Painter.getObject(id)
		obj.preDraw(event)
		obj['draw(dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS)'](event)
	}
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Choose a gradient direction.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		// Choose a gradient direction.
		var start = rgb(70, 23).split(',').map(Number)
		// Choose a gradient direction.
		var end = rgb(70, 45).split(',').map(Number)
		console.info(
			'CORE1201 paint ' +
				[
					// Choose a gradient direction.
					rgb(15, 25),
					// Choose a gradient direction.
					rgb(30, 25),
					// Choose a gradient direction.
					rgb(30, 45),
					// Choose a gradient direction.
					rgb(30, 50),
					start[0] > start[2],
					end[2] > end[0]
				].join('/') +
				' END'
		)
	} finally {
		img.close()
	}
})
ClientEvents.tick(event => {
	++t
	if (t === 12)
		Painter.paint({
			background: { type: 'rectangle', x: 10, y: 10, w: 90, h: 60, color: '#000000' },
			tile: { type: 'rectangle', x: 20, y: 20, w: 20, h: 20, color: '#ff0000' },
			stripe: { type: 'line', x: 20, y: 45, x2: 40, y2: 45, size: 4, color: '#00ff00' },
			fade: {
				type: 'gradient',
				x: 60,
				y: 20,
				w: 20,
				h: 30,
				colorTL: '#ff0000',
				colorTR: '#ff0000',
				colorBL: '#0000ff',
				colorBR: '#0000ff'
			}
		})
})
```

## What it does

Set colorTL and colorTR to red and colorBL and colorBR to blue for a vertical gradient. The rendered top sample had more red than blue, and the bottom sample had more blue than red.
