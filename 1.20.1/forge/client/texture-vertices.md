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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/texture-vertices.js`

```javascript
// Supply texture coordinates for a vertex.
let ticks = 0
let done = false
ClientEvents.paintScreen(event => {
	if (ticks < 30 || done || event.inventory) return
	done = true
	const Mode = Java.loadClass('com.mojang.blaze3d.vertex.VertexFormat$Mode')
	const Formats = Java.loadClass('com.mojang.blaze3d.vertex.DefaultVertexFormat')
	const Render = Java.loadClass('net.minecraft.client.renderer.GameRenderer')
	const m = event.matrix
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
		console.info('CORE1201 plain ' + event.buffer.building() + ' END')
	} finally {
		event.end()
	}
	event.setPositionColorTextureShader()
	event.bindTextureForSetup('minecraft:textures/item/diamond_hoe.png')
	event.setShaderTexture('minecraft:textures/item/diamond_hoe.png')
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
		console.info('CORE1201 textured ' + event.buffer.building() + ' END')
	} finally {
		event.end()
	}
	console.info('CORE1201 finished ' + event.buffer.building() + ' END')
})
```

## What it does

The seven-argument overload takes a matrix, X, Y, Z, packed color, U and V. The client accepted four vertices with UV coordinates from zero to one in a POSITION_COLOR_TEX quad buffer and closed it successfully. Binding the diamond hoe texture for setup and setting the stick as the shader texture selected two different texture IDs. Both matched the texture manager.
