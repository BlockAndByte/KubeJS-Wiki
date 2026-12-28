---
title: "Rotate a drawing"
topic_id: core.client.paint-rotate
kind: guide
folders:
  - client_scripts
examples:
  - core.client.paint-rotate.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/paint-rotate.js`

## Syntax

`event.rotateDeg(angle)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `angle` | `90` | Angle of rotation in degrees. |

Pass degrees here and radians to `rotateRad`. Opposite quarter turns cancel.

## Example

```javascript
// Rotate a drawing.
let n = 0
let drawn = false
// Inspect one HUD frame.
ClientEvents.paintScreen(event => {
	if (n < 30 || drawn || event.inventory) return
	drawn = true
	// Rotate a drawing.
	let x = event.alignX(3, 10, 'center')
	// Rotate a drawing.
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
		// Rotate a drawing.
		event.translate(5, 8)
		// Double the scale.
		event.scale(2)
		// Rotate a drawing.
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
		// Rotate a drawing.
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
		// Rotate a drawing.
		event.rectangle(20, 5, 0, 16, 16, -1, 0, 0, 1, 1)
	} finally {
		// Close the textured buffer.
		event.end()
	}
	// Disable blending.
	event.blend(false)
	// Rotate a drawing.
	event.text(Text.of('One'), 5, 25, -1, false)
	// Rotate a drawing.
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

The calls `event.rotateDeg(90)` and `event.rotateRad(-1.57079632679)` canceled each other. The final matrix retained the requested translation and scaling.

Use one copy of this drawing example. The alignment, rotation and rectangle guides share the same tick counter and drawing flag.
