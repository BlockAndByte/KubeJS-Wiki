---
title: "Align an overlay with the screen"
topic_id: core.client.paint-align
kind: guide
folders:
  - client_scripts
examples:
  - core.client.paint-align.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/paint-align.js`

## Syntax

`event.alignX(offset, width, alignment)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `offset` | `3` | Horizontal displacement from the alignment point. |
| `width` | `10` | Horizontal size of the area. |
| `alignment` | `'center'` | Determines how the drawing is aligned horizontally. |

Supply the offset, element width and alignment. The Y form uses the height.

## Example

```javascript
// Align an overlay with the screen.
let n = 0
let drawn = false
// Inspect one HUD frame.
ClientEvents.paintScreen(event => {
	if (n < 30 || drawn || event.inventory) return
	drawn = true
	// Align an overlay with the screen.
	let x = event.alignX(3, 10, 'center')
	// Align an overlay with the screen.
	let y = event.alignY(4, 16, 'end')
	console.info(
		'align ' +
			[
				x === (event.width - 10) / 2 + 3,
				y === event.height - 12,
				event.variables != null
			].join('/')
	)
	// Save the transform.
	event.push()
	try {
		// Align an overlay with the screen.
		event.translate(5, 8)
		// Double the scale.
		event.scale(2)
		// Align an overlay with the screen.
		event.scale(1, 1.5)
		console.info('before ' + event.matrix)
		// Turn a quarter circle in degrees.
		event.rotateDeg(90)
		console.info('after degrees ' + event.matrix)
		// Undo the turn in radians.
		event.rotateRad(-1.57079632679)
		console.info('after radians ' + event.matrix)
		// Read the resulting matrix.
		let m = event.matrix
		console.info(
			'transform ' +
				[
					Math.round(m.m00()),
					Math.round(m.m11()),
					Math.round(m.m30()),
					Math.round(m.m31())
				].join('/')
		)
	} finally {
		// Restore the original transform.
		event.pop()
	}
	// Enable blending.
	event.blend(true)
	// Choose the solid shader.
	event.setPositionColorShader()
	event.beginQuads(false)
	try {
		// Align an overlay with the screen.
		event.rectangle(5, 5, 0, 12, 12, -65536)
	} finally {
		// Close the solid buffer.
		event.end()
	}
	// Choose the textured shader.
	event.setPositionColorTextureShader()
	// Bind the diamond hoe texture.
	event.setShaderTexture('minecraft:textures/item/diamond_hoe.png')
	event.beginQuads(true)
	try {
		// Align an overlay with the screen.
		event.rectangle(20, 5, 0, 16, 16, -1, 0, 0, 1, 1)
	} finally {
		// Close the textured buffer.
		event.end()
	}
	// Disable blending.
	event.blend(false)
	// Align an overlay with the screen.
	event.text(Text.of('One'), 5, 25, -1, false)
	// Align an overlay with the screen.
	event.rawText(Text.of('Two').visualOrderText, 5, 36, -1, true)
	console.info(
		'draw ' +
			[event.buffer.building(), event.mouseX, event.mouseY].join('/')
	)
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	n++
})
```

For bold gold text with italics turned off, replace `Text.of('One')` with `Text.of('One').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

For a width of ten and an offset of three, `event.alignX(3, 10, 'center')` returned half the available width plus three. For a height of sixteen and an offset of four, `event.alignY(4, 16, 'end')` returned the screen height minus twelve. The alignment names are `START`, `CENTER` and `END`. Each name resolved back to its value.

Use one copy of this drawing example. The alignment, rotation and rectangle guides share the same tick counter and drawing flag.
