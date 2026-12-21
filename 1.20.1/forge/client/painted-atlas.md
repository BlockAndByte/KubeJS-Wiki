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

`kubejs/client_scripts/painted-atlas.js`

## Syntax

`tool.textureAtlas`

Read the painted sprite atlas and compare it with the model manager lookup.

## Example

```javascript
// Identify a painted icon’s texture atlas.
let t = 0,
	done = false
// Inspect the HUD after the tool has drawn.
ClientEvents.paintScreen(event => {
	if (t < 36 || done || event.inventory) return
	done = true
	// Read the Painter for this frame.
	const p = event.painter
	// Find the tool sprite by ID.
	const tool = Painter.getObject('tool')
	console.info(
		'units ' +
			[
				p.unitContext != null,
				p.deltaUnit.getFloat(event) === event.delta,
				p.screenWidthUnit.getFloat(event) === event.width,
				p.screenHeightUnit.getFloat(event) === event.height,
				p.mouseXUnit.getFloat(event) === event.width / 2,
				p.mouseYUnit.getFloat(event) === event.height / 2,
				p.defaultLineSizeUnit.getFloat(event) >= 2.5
			].join('/')
	)
	console.info(
		'atlas ' +
			[
				tool.textureAtlas != null,
				tool.textureAtlas === Client.modelManager.getAtlas(tool.atlas)
			].join('/')
	)
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	t++
	// Prepare the objects before sampling the frame.
	if (t === 12) Painter.paint({
		"tool": {
			"type": "atlas_texture",
			"texture": "minecraft:item/diamond_hoe",
			"x": 12,
			"y": 12,
			"w": 16,
			"h": 16
		}
	})
})
```

## What it does

After the diamond hoe icon drew, `Painter.getObject('tool').textureAtlas` matched the atlas returned by the client model manager for the same object’s `atlas` ID. Here `tool` is the ID supplied to `Painter.paint()`.
