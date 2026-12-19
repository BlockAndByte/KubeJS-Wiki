---
title: "Choose a face culling direction"
topic_id: core.server.model-cull
kind: guide
folders:
  - server_scripts
examples:
  - core.server.model-cull.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/model-cull.js`

```javascript
// Choose a face culling direction.
ServerEvents.loaded(event => {
	const Model = Java.loadClass('dev.latvian.mods.kubejs.client.ModelGenerator')
	const Box = Java.loadClass('net.minecraft.world.phys.AABB')
	const m = new Model()
	const original = m.toJson().get('parent').asString
	m.parent('')
	// Choose a face culling direction.
	m.texture('top', 'minecraft:block/stone')
	m.textures({ side: 'minecraft:block/dirt', particle: 'minecraft:block/stone' })
	m.element(el => {
		// Choose a face culling direction.
		el.box(new Box(0, 0, 0, 1, 0.5, 1))
		// Choose a face culling direction.
		el.face('up', face => face.tex('#top').cull().uv(0, 0, 16, 16).tintindex(1))
		// Choose a face culling direction.
		el.face('north', face => face.tex('#side').cull('south'))
	})
	const json = m.toJson()
	const piece = json.getAsJsonArray('elements').get(0).asJsonObject
	const up = piece.getAsJsonObject('faces').getAsJsonObject('up')
	const north = piece.getAsJsonObject('faces').getAsJsonObject('north')
	console.info(
		'CORE1201 model ' +
			[
				original,
				json.has('parent'),
				json.getAsJsonObject('textures').size(),
				piece.getAsJsonArray('to').get(1).asInt
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 face ' +
			[
				up.get('texture').asString,
				up.get('cullface').asString,
				up.get('tintindex').asInt,
				up.getAsJsonArray('uv').get(3).asInt,
				north.get('cullface').asString,
				north.has('uv')
			].join('/') +
			' END'
	)
})
```

## What it does

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. Calling `face.cull()` on the upper face wrote up. Calling `face.cull('south')` on the north face wrote south.
