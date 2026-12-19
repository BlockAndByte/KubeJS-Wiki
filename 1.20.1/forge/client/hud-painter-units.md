---
title: "Read Painter units during HUD drawing"
topic_id: core.client.hud-painter-units
kind: guide
folders:
  - client_scripts
examples:
  - core.client.hud-painter-units.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/hud-painter-units.js`

```javascript
// Read Painter units during HUD drawing.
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

In `ClientEvents.paintScreen`, `event.painter.screenWidthUnit.getFloat(event)` and `screenHeightUnit.getFloat(event)` matched the scaled frame size. The mouse units pointed to the center of the HUD, and `deltaUnit` matched the frame delta. The default line size was at least 2.5.
