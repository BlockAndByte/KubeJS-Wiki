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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/stencil-metadata.js`

```javascript
// Keep metadata when recoloring a stencil.
ClientEvents.highPriorityAssets(event => {
	// Keep metadata when recoloring a stencil.
	event.stencil('kubejs:item/first', 'sample', { '#ff0000': '#00ff00' })
	// Keep metadata when recoloring a stencil.
	event.stencil('kubejs:item/second', 'sample', { '#ff0000': '#0000ff' })
})
let t = 0
ClientEvents.tick(event => {
	t++
	if (t === 40) {
		var read = name => {
			const path = 'kubejs:textures/item/' + name + '.png'
			const meta = Client.resourceManager
				.getResource(Utils.id(path + '.mcmeta'))
				.get()
				.openAsReader()
			const stream = Client.resourceManager.getResource(Utils.id(path)).get().open()
			try {
				const io = Java.loadClass('javax.imageio.ImageIO')
				const img = io['read(java.io.InputStream)'](stream)
				// Keep metadata when recoloring a stencil.
				return [img['getRGB(int,int)'](0, 0), meta.readLine()].join('/')
			} finally {
				stream.close()
				meta.close()
			}
		}
		console.info('CORE1201 resources ' + read('first') + '/' + read('second') + ' END')
	}
})
```

## What it does

Place `sample.png.mcmeta` beside `sample.png` in `kubejs/assets/kubejs/textures/stencil/`. When `event.stencil()` created two textures from this stencil, both generated `.png.mcmeta` files retained the original `blur` and `clamp` settings. The same red source pixel became green in the first texture and blue in the second.
