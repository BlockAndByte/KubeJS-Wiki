---
title: "Align a notification item icon"
topic_id: core.client.toast-icon-offset
kind: guide
folders:
  - client_scripts
examples:
  - core.client.toast-icon-offset.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/toast-icon-offset.js`

```javascript
// Align a notification item icon.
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
		// Align a notification item icon.
		event.rectangle(5, 5, 0, 114, 70, -16777216)
	} finally {
		event.end()
	}
	event.blend(false)
	const Tex = Java.loadClass('dev.latvian.mods.kubejs.client.NotificationToast$TextureIcon')
	const Atlas = Java.loadClass('dev.latvian.mods.kubejs.client.NotificationToast$AtlasIcon')
	const Icon = Java.loadClass('dev.latvian.mods.kubejs.client.NotificationToast$ItemIcon')
	// Align a notification item icon.
	const a = new Tex(Client, 'minecraft:textures/item/diamond_hoe.png')
	// Align a notification item icon.
	const b = Atlas.of(Client, 'minecraft:item/diamond_hoe')
	// Align a notification item icon.
	const c = new Icon(Client, 'minecraft:diamond_hoe')
	event.blend(true)
	// Align a notification item icon.
	a.draw(Client, event.graphics, 20, 20, 16)
	// Align a notification item icon.
	b.draw(Client, event.graphics, 44, 20, 16)
	// Align a notification item icon.
	c.draw(Client, event.graphics, 68, 20, 16)
	event.graphics.flush()
	console.info(
		'CORE1201 ids ' +
			[a.texture(), b.sprite().contents().name(), c.stack().id].join(',') +
			' END'
	)
	const img = Shot.takeScreenshot(Client.mainRenderTarget)
	try {
		var rgb = (x, y) => {
			// Align a notification item icon.
			const v = img.getPixelRGBA(
				Math.floor((x * img.width) / event.width),
				Math.floor((y * img.height) / event.height)
			)
			return [v & 255, (v >> 8) & 255, (v >> 16) & 255].join(',')
		}
		var count = 0,
			same = true,
			item = true,
			original = true
		for (var j = 0; j < 16; j++)
			for (var i = 0; i < 16; i++) {
				// Align a notification item icon.
				var p = x => rgb(x + i + 0.5, j + 12.5)
				if (p(12) !== '0,0,0') count++
				if (p(12) !== p(36)) same = false
				if ((p(12) === '0,0,0') !== (p(60) === '0,0,0')) original = false
				// Align a notification item icon.
				if ((p(12) === '0,0,0') !== (rgb(58 + i + 0.5, j + 14.5) === '0,0,0'))
					item = false
			}
		console.info(
			'CORE1201 icons ' + [count > 0, same, item && !original].join('/') + ' END'
		)
	} finally {
		img.close()
	}
})
```

## What it does

The 16 by 16 diamond hoe texture and atlas sprite aligned at the same center. The item icon appeared two GUI units left and two units down at the same coordinates. Its silhouette matched the texture after accounting for that offset.
