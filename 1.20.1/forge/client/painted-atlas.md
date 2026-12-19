---
title: "Identify a painted icon\u2019s texture atlas"
topic_id: core.client.painted-atlas
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painted-atlas.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painted-atlas.js`

```javascript
// Identify a painted icon’s texture atlas.
let t = 0,
	done = false
ClientEvents.paintScreen(event => {
	if (t < 36 || done || event.inventory) return
	done = true
	const p = event.painter
	const tool = Painter.getObject('tool')
	console.info(
		'CORE1201 units ' +
			[
				p.unitContext != null,
				p.deltaUnit.getFloat(event) === event.delta,
				p.screenWidthUnit.getFloat(event) === event.width,
				p.screenHeightUnit.getFloat(event) === event.height,
				p.mouseXUnit.getFloat(event) === event.width / 2,
				p.mouseYUnit.getFloat(event) === event.height / 2,
				p.defaultLineSizeUnit.getFloat(event) >= 2.5
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 atlas ' +
			[
				tool.textureAtlas != null,
				tool.textureAtlas === Client.modelManager.getAtlas(tool.atlas)
			].join('/') +
			' END'
	)
})
```

## What it does

After the diamond hoe icon drew, `Painter.getObject('tool').textureAtlas` matched the atlas returned by the client model manager for the same object’s `atlas` ID. Here `tool` is the ID supplied to `Painter.paint()`.
