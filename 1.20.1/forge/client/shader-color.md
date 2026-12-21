---
title: "Set and reset the shader tint"
topic_id: core.client.shader-color
kind: guide
folders:
  - client_scripts
examples:
  - core.client.shader-color.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/shader-color.js`

## Syntax

`event.setShaderColor(red, green, blue, alpha)`

Specify the four channels and call `event.resetShaderColor()` after reading the tint.

## Example

```javascript
// Set and reset the shader tint.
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
		// Set and reset the shader tint.
		event.translate(4, 5, 0)
		// Set and reset the shader tint.
		event.scale(2, 3, 1)
		// Apply the identity quaternion.
		event.multiply(new Quaternion())
		// Set and reset the shader tint.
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
	// Set and reset the shader tint.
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

In the paint callback, `event.setShaderColor(1, 0.5, 0, 0.25)` set the red, green, blue and alpha channels. Calling `event.resetShaderColor()` returned all four to one. The client reported blending disabled after `blend(false)` and enabled after `blend(true)`. Selecting the plain and textured shaders returned different shader objects. Supplying the plain shader again restored it.
