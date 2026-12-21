---
title: "Start a vertex buffer"
topic_id: core.client.vertex-buffer
kind: guide
folders:
  - client_scripts
examples:
  - core.client.vertex-buffer.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/vertex-buffer.js`

## Syntax

`event.begin(mode, format)`

Use quads and a position-color format. Submit four vertices and close the buffer.

## Example

```javascript
// Start a vertex buffer.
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
	// Start a vertex buffer.
	event.begin(Mode.QUADS, Formats.POSITION_COLOR)
	try {
		// Start a vertex buffer.
		event.vertex(m, 4, 4, 0, -1)
		// Start a vertex buffer.
		event.vertex(m, 4, 20, 0, -1)
		// Start a vertex buffer.
		event.vertex(m, 20, 20, 0, -1)
		// Start a vertex buffer.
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
		// Start a vertex buffer.
		event.vertex(m, 24, 4, 0, -1, 0, 0)
		// Start a vertex buffer.
		event.vertex(m, 24, 20, 0, -1, 0, 1)
		// Start a vertex buffer.
		event.vertex(m, 40, 20, 0, -1, 1, 1)
		// Start a vertex buffer.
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

The client began a quad buffer with `event.begin(Mode.QUADS, Formats.POSITION_COLOR)`. The buffer reported that it was building until `event.end()` finished the draw.
