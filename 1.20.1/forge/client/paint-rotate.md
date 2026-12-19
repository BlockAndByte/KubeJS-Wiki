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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/paint-rotate.js`

```javascript
// Rotate a drawing.
let n = 0
let drawn = false
ClientEvents.paintScreen(event => {
	if (n < 30 || drawn || event.inventory) return
	drawn = true
	// Rotate a drawing.
	const x = event.alignX(3, 10, 'center')
	// Rotate a drawing.
	const y = event.alignY(4, 16, 'end')
	console.info(
		'CORE1201 align ' +
			[
				x === (event.width - 10) / 2 + 3,
				y === event.height - 12,
				event.variables != null
			].join('/') +
			' END'
	)
	event.push()
	try {
		// Rotate a drawing.
		event.translate(5, 8)
		event.scale(2)
		// Rotate a drawing.
		event.scale(1, 1.5)
		console.info('before ' + event.matrix + ' pi ' + Math.PI)
		event.rotateDeg(90)
		console.info('after degrees ' + event.matrix)
		event.rotateRad(-1.57079632679)
		console.info('after radians ' + event.matrix)
		const m = event.matrix
		console.info(
			'CORE1201 transform ' +
				[
					Math.round(m.m00()),
					Math.round(m.m11()),
					Math.round(m.m30()),
					Math.round(m.m31())
				].join('/') +
				' END'
		)
	} finally {
		event.pop()
	}
	event.blend(true)
	event.setPositionColorShader()
	event['beginQuads(boolean)'](false)
	try {
		// Rotate a drawing.
		event.rectangle(5, 5, 0, 12, 12, -65536)
	} finally {
		event.end()
	}
	event.setPositionColorTextureShader()
	event.setShaderTexture('minecraft:textures/item/diamond_hoe.png')
	event['beginQuads(boolean)'](true)
	try {
		// Rotate a drawing.
		event.rectangle(20, 5, 0, 16, 16, -1, 0, 0, 1, 1)
	} finally {
		event.end()
	}
	event.blend(false)
	// Rotate a drawing.
	event.text(Text.of('One'), 5, 25, -1, false)
	// Rotate a drawing.
	event.rawText(Text.of('Two').visualOrderText, 5, 36, -1, true)
	console.info(
		'CORE1201 draw ' +
			[event.buffer.building(), event.mouseX, event.mouseY].join('/') +
			' END'
	)
})
```

## What it does

The calls `event.rotateDeg(90)` and `event.rotateRad(-1.57079632679)` canceled each other. The final matrix retained the requested translation and scaling.
