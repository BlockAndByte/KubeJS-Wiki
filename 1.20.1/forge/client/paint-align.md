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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/paint-align.js`

```javascript
// Align an overlay with the screen.
let n = 0
let drawn = false
ClientEvents.paintScreen(event => {
	if (n < 30 || drawn || event.inventory) return
	drawn = true
	// Align an overlay with the screen.
	const x = event.alignX(3, 10, 'center')
	// Align an overlay with the screen.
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
		// Align an overlay with the screen.
		event.translate(5, 8)
		event.scale(2)
		// Align an overlay with the screen.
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
		// Align an overlay with the screen.
		event.rectangle(5, 5, 0, 12, 12, -65536)
	} finally {
		event.end()
	}
	event.setPositionColorTextureShader()
	event.setShaderTexture('minecraft:textures/item/diamond_hoe.png')
	event['beginQuads(boolean)'](true)
	try {
		// Align an overlay with the screen.
		event.rectangle(20, 5, 0, 16, 16, -1, 0, 0, 1, 1)
	} finally {
		event.end()
	}
	event.blend(false)
	// Align an overlay with the screen.
	event.text(Text.of('One'), 5, 25, -1, false)
	// Align an overlay with the screen.
	event.rawText(Text.of('Two').visualOrderText, 5, 36, -1, true)
	console.info(
		'CORE1201 draw ' +
			[event.buffer.building(), event.mouseX, event.mouseY].join('/') +
			' END'
	)
})
```

## What it does

For a width of ten and an offset of three, `event.alignX(3, 10, 'center')` returned half the available width plus three. For a height of sixteen and an offset of four, `event.alignY(4, 16, 'end')` returned the screen height minus twelve. The alignment names are `START`, `CENTER` and `END`. Each name resolved back to its value.
