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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/vertex-buffer.js`

```javascript
// Start a vertex buffer.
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
		console.info('CORE1201 plain ' + event.buffer.building() + ' END')
	} finally {
		event.end()
	}
	event.setPositionColorTextureShader()
	event.bindTextureForSetup('minecraft:textures/item/diamond_hoe.png')
	event.setShaderTexture('minecraft:textures/item/diamond_hoe.png')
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
		console.info('CORE1201 textured ' + event.buffer.building() + ' END')
	} finally {
		event.end()
	}
	console.info('CORE1201 finished ' + event.buffer.building() + ' END')
})
```

## What it does

The client began a quad buffer with `event.begin(Mode.QUADS, Formats.POSITION_COLOR)`. The buffer reported that it was building until `event.end()` finished the draw.
