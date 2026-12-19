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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/group-layout.js`

```javascript
// Scale a group of screen objects.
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
		// Scale a group of screen objects.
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
			'CORE1201 layout ' +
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
				].join('/') +
				' END'
		)
	} finally {
		img.close()
	}
})
```

## What it does

A screen group at (10, 10) with scale 2 placed its child at (20, 20) when the child offset was (5, 5). Scaling affected the size of the child as well as its offset.
