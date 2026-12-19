---
title: "Set line spacing for Painter text"
topic_id: core.client.line-spacing
kind: guide
folders:
  - client_scripts
examples:
  - core.client.line-spacing.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/line-spacing.js`

```javascript
// Set line spacing for Painter text.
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
		// Set line spacing for Painter text.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		event.end()
	}
	event.blend(false)
	for (var id of ['cluster', 'caption']) {
		var obj = Painter.getObject(id)
		obj.preDraw(event)
		obj['draw(dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS)'](event)
	}
	event.graphics.flush()
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Set line spacing for Painter text.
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
				// Set line spacing for Painter text.
				var one = rgb(i + 70, j + 12)
				// Set line spacing for Painter text.
				var two = rgb(i + 70, j + 26)
				if (one !== '0,0,0') a++
				if (two !== '0,0,0') b++
				if (one !== two) equal = false
			}
		console.info(
			'CORE1201 layout ' +
				[
					// Set line spacing for Painter text.
					rgb(17, 17),
					// Set line spacing for Painter text.
					rgb(22, 22),
					// Set line spacing for Painter text.
					rgb(33, 33),
					// Set line spacing for Painter text.
					rgb(40, 24),
					// Set line spacing for Painter text.
					rgb(48, 24),
					a > 0,
					b > 0,
					equal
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
			cluster: {
				type: 'screen_group',
				x: 10,
				y: 10,
				scale: 2,
				children: {
					mark: { type: 'rectangle', x: 5, y: 5, w: 8, h: 8, color: '#FF00FF00' },
					hidden: {
						type: 'rectangle',
						visible: false,
						x: 17,
						y: 5,
						w: 8,
						h: 8,
						color: '#FFFF0000'
					}
				}
			},
			caption: {
				type: 'text',
				textLines: ['Oak', 'Oak'],
				lineSpacing: 14,
				x: 70,
				y: 12,
				shadow: false,
				color: '#FFFFFFFF'
			}
		})
})
```

## What it does

The two identical entries in textLines produced matching pixels 14 units apart with lineSpacing set to 14.
