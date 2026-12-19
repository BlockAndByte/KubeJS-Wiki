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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/item-center.js`

```javascript
// Align an item with a texture.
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
		// Align an item with a texture.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		event.end()
	}
	event.blend(false)
	for (var id of ['atlas', 'texture', 'item', 'block']) {
		var obj = Painter.getObject(id)
		obj.preDraw(event)
		obj['draw(dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS)'](event)
	}
	event.graphics.flush()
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
			'CORE1201 sprites ' +
				[count > 0, same, item, stone > count, stone < 256].join('/') +
				' END'
		)
	} finally {
		img.close()
	}
})
```

## What it does

For a 16 by 16 diamond hoe icon, position the Painter item at the center of the intended area. The item at (68, 20) matched the shape of the texture beginning at (60, 12). The atlas sprite and the direct texture had identical colors across all 256 samples.
