---
title: "Isolate drawing transforms"
topic_id: core.client.paint-matrix
kind: guide
folders:
  - client_scripts
examples:
  - core.client.paint-matrix.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/paint-matrix.js`

```javascript
// Isolate drawing transforms.
let n = 0
let seen = false
ClientEvents.paintScreen(event => {
	if (n < 30 || seen || event.inventory) return
	seen = true
	const Render = Java.loadClass('com.mojang.blaze3d.systems.RenderSystem')
	const Matrix = Java.loadClass('org.joml.Matrix4f')
	const Quaternion = Java.loadClass('org.joml.Quaternionf')
	const original = event.matrix
	event.push()
	try {
		// Isolate drawing transforms.
		event.translate(4, 5, 0)
		// Isolate drawing transforms.
		event.scale(2, 3, 1)
		event.multiply(new Quaternion())
		// Isolate drawing transforms.
		event.multiplyWithMatrix(new Matrix().translation(1, 1, 0))
		const m = event.matrix
		console.info(
			'CORE1201 matrix ' +
				[
					m.m30() - original.m30(),
					m.m31() - original.m31(),
					m.m00() / original.m00(),
					m.m11() / original.m11()
				].join('/') +
				' END'
		)
	} finally {
		event.pop()
	}
	console.info('CORE1201 restored ' + (event.matrix === original) + ' END')
	// Isolate drawing transforms.
	event.setShaderColor(1, 0.5, 0, 0.25)
	const tint = Render.getShaderColor()
	console.info('CORE1201 color ' + [tint[0], tint[1], tint[2], tint[3]].join('/') + ' END')
	event.resetShaderColor()
	console.info('CORE1201 reset ' + [tint[0], tint[1], tint[2], tint[3]].join('/') + ' END')
})
```

## What it does

Use `event.push()` before changing the drawing matrix and `event.pop()` in a finally block to restore it. Translating by four and five, scaling by two and three and multiplying by a unit translation produced offsets of six and eight. Popping restored the original matrix. A quaternion rotation of `1.5707963267948966` radians turned the XY axes by a quarter turn. In this callback `Math.PI` was undefined. Popping the transform restored the original matrix.
