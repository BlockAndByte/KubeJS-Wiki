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

`kubejs/client_scripts/paint-matrix.js`

## Syntax

`event.push()`

Save the transform before editing it and use `event.pop()` in `finally` to restore it.

## Example

```javascript
// Isolate drawing transforms.
let n = 0
let seen = false
// Inspect the HUD transform and tint.
ClientEvents.paintScreen(event => {
	if (n < 30 || seen || event.inventory) return
	seen = true
	// Access the shader color reader.
	const Render = Java.loadClass('com.mojang.blaze3d.systems.RenderSystem')
	// Load the matrix class.
	const Matrix = Java.loadClass('org.joml.Matrix4f')
	// Load the quaternion class.
	const Quaternion = Java.loadClass('org.joml.Quaternionf')
	// Remember the current transform.
	const original = event.matrix
	// Save the transform.
	event.push()
	try {
		// Isolate drawing transforms.
		event.translate(4, 5, 0)
		// Isolate drawing transforms.
		event.scale(2, 3, 1)
		// Apply the identity quaternion.
		event.multiply(new Quaternion())
		// Isolate drawing transforms.
		event.multiplyWithMatrix(new Matrix().translation(1, 1, 0))
		// Read the transformed matrix.
		const m = event.matrix
		console.info(
			'matrix ' +
				[
					m.m30() - original.m30(),
					m.m31() - original.m31(),
					m.m00() / original.m00(),
					m.m11() / original.m11()
				].join('/')
		)
	} finally {
		// Restore the original matrix.
		event.pop()
	}
	console.info('restored ' + (event.matrix === original))
	// Isolate drawing transforms.
	event.setShaderColor(1, 0.5, 0, 0.25)
	// Read the four shader channels.
	const tint = Render.getShaderColor()
	console.info('color ' + [tint[0], tint[1], tint[2], tint[3]].join('/'))
	// Restore all channels to one.
	event.resetShaderColor()
	console.info('reset ' + [tint[0], tint[1], tint[2], tint[3]].join('/'))
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	n++
})
```

## What it does

Use `event.push()` before changing the drawing matrix and `event.pop()` in a finally block to restore it. Translating by four and five, scaling by two and three and multiplying by a unit translation produced offsets of six and eight. Popping restored the original matrix. A quaternion rotation of `1.5707963267948966` radians turned the XY axes by a quarter turn. In this callback `Math.PI` was undefined. Popping the transform restored the original matrix.
