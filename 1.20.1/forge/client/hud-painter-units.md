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

`kubejs/client_scripts/hud-painter-units.js`

## Syntax

`p.deltaUnit.getFloat(event)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |

`p.screenWidthUnit.getFloat(event)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |

`p.screenHeightUnit.getFloat(event)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |

`p.mouseXUnit.getFloat(event)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |

`p.mouseYUnit.getFloat(event)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |

`p.defaultLineSizeUnit.getFloat(event)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |

Evaluate the screen unit against this frame and compare it with the scaled width.

## Example

```javascript
// Read Painter units during HUD drawing.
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

In `ClientEvents.paintScreen`, `event.painter.screenWidthUnit.getFloat(event)` and `screenHeightUnit.getFloat(event)` matched the scaled frame size. The mouse units pointed to the center of the HUD, and `deltaUnit` matched the frame delta. The default line size was at least 2.5.

## Related tasks

- [Move a label](painter-text-lines.md)
- [Remove a drawing](painter-remove.md)
