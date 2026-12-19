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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/opaque-black.js`

```javascript
// Draw an opaque black rectangle.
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
		// Draw an opaque black rectangle.
		event.rectangle(5, 5, 0, 114, 70, -1)
	} finally {
		event.end()
	}
	event.blend(false)
	var opacity = []
	for (var id of ['six', 'eight', 'number']) {
		var obj = Painter.getObject(id)
		obj.preDraw(event)
		obj['draw(dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS)'](event)
		opacity.push((obj.color.getInt(event) >>> 24) & 255)
	}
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
			'CORE1201 blacks ' +
				// Draw an opaque black rectangle.
				[rgb(15, 18), rgb(35, 18), rgb(55, 18), rgb(75, 18), opacity.join(',')].join(
					'/'
				) +
				' END'
		)
	} finally {
		img.close()
	}
})
```

## What it does

Use `#FF000000` or the signed integer `-16777216` for an opaque black Painter rectangle. Both produced black pixels over a white background.

## Issues

The six-digit value `#000000` produced alpha zero. The background stayed white where the rectangle should have appeared.
