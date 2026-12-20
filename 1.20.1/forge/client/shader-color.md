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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/shader-color.js`

```javascript
// Set and reset the shader tint.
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
		// Set and reset the shader tint.
		event.translate(4, 5, 0)
		// Set and reset the shader tint.
		event.scale(2, 3, 1)
		event.multiply(new Quaternion())
		// Set and reset the shader tint.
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
	// Set and reset the shader tint.
	event.setShaderColor(1, 0.5, 0, 0.25)
	const tint = Render.getShaderColor()
	console.info('CORE1201 color ' + [tint[0], tint[1], tint[2], tint[3]].join('/') + ' END')
	event.resetShaderColor()
	console.info('CORE1201 reset ' + [tint[0], tint[1], tint[2], tint[3]].join('/') + ' END')
})
```

## What it does

In the paint callback, `event.setShaderColor(1, 0.5, 0, 0.25)` set the red, green, blue and alpha channels. Calling `event.resetShaderColor()` returned all four to one. The client reported blending disabled after `blend(false)` and enabled after `blend(true)`. Selecting the plain and textured shaders returned different shader objects. Supplying the plain shader again restored it.
