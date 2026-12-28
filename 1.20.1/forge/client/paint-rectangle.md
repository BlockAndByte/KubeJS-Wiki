---
title: "Submit rectangles to the drawing buffer"
topic_id: core.client.paint-rectangle
kind: guide
folders:
  - client_scripts
examples:
  - core.client.paint-rectangle.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/paint-rectangle.js`

## Syntax

`event.rectangle(x, y, z, width, height, color)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `5` | X coordinate. |
| `y` | `5` | Y coordinate. |
| `z` | `0` | Z coordinate. |
| `width` | `12` | Horizontal size of the area. |
| `height` | `12` | Vertical size of the area. |
| `color` | `-65536` | Colour used for rendering. |

`event.rectangle(x, y, z, width, height, color, u0, v0, u1, v1)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `20` | X coordinate. |
| `y` | `5` | Y coordinate. |
| `z` | `0` | Z coordinate. |
| `width` | `16` | Horizontal size of the area. |
| `height` | `16` | Vertical size of the area. |
| `color` | `-1` | Colour used for rendering. |
| `u0` | `0` | Starting texture coordinate on this axis. |
| `v0` | `0` | Starting texture coordinate on this axis. |
| `u1` | `1` | Ending texture coordinate on this axis. |
| `v1` | `1` | Ending texture coordinate on this axis. |

Append the starting and ending U and V coordinates for the textured version.

## Example

```javascript
// Submit rectangles to the drawing buffer.
let n = 0
let drawn = false
// Inspect one HUD frame.
ClientEvents.paintScreen(event => {
	if (n < 30 || drawn || event.inventory) return
	drawn = true
	// Submit rectangles to the drawing buffer.
	let x = event.alignX(3, 10, 'center')
	// Submit rectangles to the drawing buffer.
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
		// Submit rectangles to the drawing buffer.
		event.translate(5, 8)
		// Double the scale.
		event.scale(2)
		// Submit rectangles to the drawing buffer.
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
		// Submit rectangles to the drawing buffer.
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
		// Submit rectangles to the drawing buffer.
		event.rectangle(20, 5, 0, 16, 16, -1, 0, 0, 1, 1)
	} finally {
		// Close the textured buffer.
		event.end()
	}
	// Disable blending.
	event.blend(false)
	// Submit rectangles to the drawing buffer.
	event.text(Text.of('One'), 5, 25, -1, false)
	// Submit rectangles to the drawing buffer.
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

The test used `event.beginQuads(false)` for a solid rectangle and true for a textured rectangle. The rectangle takes X, Y, Z, width, height and color. For a texture, append the starting and ending U and V coordinates. Calling `event.end()` closed the buffer. This check did not assess the rendered pixels.

Use one copy of this drawing example. The alignment, rotation and rectangle guides share the same tick counter and drawing flag.
