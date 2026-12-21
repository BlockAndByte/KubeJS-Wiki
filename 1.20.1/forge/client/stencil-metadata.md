---
title: "Keep metadata when recoloring a stencil"
topic_id: core.client.stencil-metadata
kind: guide
folders:
  - client_scripts
examples:
  - core.client.stencil-metadata.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/stencil-metadata.js`

Place `sample.png.mcmeta` beside `sample.png` in `kubejs/assets/kubejs/textures/stencil/`.

## Syntax

`event.stencil(target, source, colors)` writes a texture from a named stencil. Each map key is an original color and its value is the replacement.

## Example

```javascript
// Keep metadata when recoloring a stencil.
ClientEvents.highPriorityAssets(event => {
	// Keep metadata when recoloring a stencil.
	event.stencil('kubejs:item/first', 'sample', { '#ff0000': '#00ff00' })
	// Keep metadata when recoloring a stencil.
	event.stencil('kubejs:item/second', 'sample', { '#ff0000': '#0000ff' })
})
let t = 0
// Compare the generated resources at tick 40.
ClientEvents.tick(event => {
	t++
	if (t === 40) {
		var read = name => {
			// Build the generated PNG path.
			const path = 'kubejs:textures/item/' + name + '.png'
			// Open its metadata reader.
			const meta = Client.resourceManager
				.getResource(Utils.id(path + '.mcmeta'))
				.get()
				.openAsReader()
			// Open its texture stream.
			const stream = Client.resourceManager.getResource(Utils.id(path)).get().open()
			try {
				// Load the Java image reader.
				const io = Java.loadClass('javax.imageio.ImageIO')
				// Decode the generated texture.
				const img = io['read(java.io.InputStream)'](stream)
				// Keep metadata when recoloring a stencil.
				return [img['getRGB(int,int)'](0, 0), meta.readLine()].join('/')
			} finally {
				stream.close()
				meta.close()
			}
		}
		console.info('resources ' + read('first') + '/' + read('second'))
	}
})
```

## What it does

When `event.stencil()` created two textures from this stencil, both generated `.png.mcmeta` files retained the original `blur` and `clamp` settings. The same red source pixel became green in the first texture and blue in the second.
