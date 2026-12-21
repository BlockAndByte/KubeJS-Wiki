---
title: "Supply texture coordinates for a vertex"
topic_id: core.client.texture-vertices
kind: guide
folders:
  - client_scripts
examples:
  - core.client.texture-vertices.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/texture-vertices.js`

## Syntax

`event.vertex(matrix, x, y, z, color, u, v)`

Pass the transform, position, packed color and the two texture coordinates.

## Example

```javascript
// Supply texture coordinates for a vertex.
let ticks = 0
let done = false
// Submit both buffers during one HUD frame.
ClientEvents.paintScreen(event => {
	if (ticks < 30 || done || event.inventory) return
	done = true
	// Load the drawing modes.
	const Mode = Java.loadClass('com.mojang.blaze3d.vertex.VertexFormat$Mode')
	// Load the available vertex layouts.
	const Formats = Java.loadClass('com.mojang.blaze3d.vertex.DefaultVertexFormat')
	// Access the shader provider.
	const Render = Java.loadClass('net.minecraft.client.renderer.GameRenderer')
	// Use the current transform.
	const m = event.matrix
	// Choose the position-color shader.
	event.setShaderInstance(() => Render.getPositionColorShader())
	// Supply texture coordinates for a vertex.
	event.begin(Mode.QUADS, Formats.POSITION_COLOR)
	try {
		// Supply texture coordinates for a vertex.
		event.vertex(m, 4, 4, 0, -1)
		// Supply texture coordinates for a vertex.
		event.vertex(m, 4, 20, 0, -1)
		// Supply texture coordinates for a vertex.
		event.vertex(m, 20, 20, 0, -1)
		// Supply texture coordinates for a vertex.
		event.vertex(m, 20, 4, 0, -1)
		console.info('plain ' + event.buffer.building())
	} finally {
		// Finish the solid quad.
		event.end()
	}
	// Use the textured shader.
	event.setPositionColorTextureShader()
	// Prepare the texture binding.
	event.bindTextureForSetup('minecraft:textures/item/diamond_hoe.png')
	// Set the shader texture.
	event.setShaderTexture('minecraft:textures/item/diamond_hoe.png')
	// Start the textured quads.
	event.beginQuads(Formats.POSITION_COLOR_TEX)
	try {
		// Supply texture coordinates for a vertex.
		event.vertex(m, 24, 4, 0, -1, 0, 0)
		// Supply texture coordinates for a vertex.
		event.vertex(m, 24, 20, 0, -1, 0, 1)
		// Supply texture coordinates for a vertex.
		event.vertex(m, 40, 20, 0, -1, 1, 1)
		// Supply texture coordinates for a vertex.
		event.vertex(m, 40, 4, 0, -1, 1, 0)
		console.info('textured ' + event.buffer.building())
	} finally {
		// Close the textured buffer.
		event.end()
	}
	console.info('finished ' + event.buffer.building())
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	ticks++
})
```

## What it does

The seven-argument overload takes a matrix, X, Y, Z, packed color, U and V. The client accepted four vertices with UV coordinates from zero to one in a POSITION_COLOR_TEX quad buffer and closed it successfully. Binding the diamond hoe texture for setup and setting the stick as the shader texture selected two different texture IDs. Both matched the texture manager.
