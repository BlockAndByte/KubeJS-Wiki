---
title: "Set face texture coordinates"
topic_id: core.server.model-uv
kind: guide
folders:
  - server_scripts
examples:
  - core.server.model-uv.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/model-uv.js`

## Syntax

`face.uv(u1, v1, u2, v2)` sets opposite corners of the texture rectangle. The upper face uses the full 16 by 16 area. The check reads model JSON.

## Example

```javascript
// Set face texture coordinates.
ServerEvents.loaded(event => {
	// Load the model generator.
	const Model = Java.loadClass('dev.latvian.mods.kubejs.client.ModelGenerator')
	// Load the bounding box class.
	const Box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Start an empty model.
	const m = new Model()
	// Record the original parent.
	const original = m.toJson().get('parent').asString
	m.parent('')
	// Set face texture coordinates.
	m.texture('top', 'minecraft:block/stone')
	m.textures({ side: 'minecraft:block/dirt', particle: 'minecraft:block/stone' })
	m.element(el => {
		// Set face texture coordinates.
		el.box(new Box(0, 0, 0, 1, 0.5, 1))
		// Set face texture coordinates.
		el.face('up', face => face.tex('#top').cull().uv(0, 0, 16, 16).tintindex(1))
		// Set face texture coordinates.
		el.face('north', face => face.tex('#side').cull('south'))
	})
	// Serialize the model.
	const json = m.toJson()
	// Inspect the first element.
	const piece = json.getAsJsonArray('elements').get(0).asJsonObject
	// Read the upper face.
	const up = piece.getAsJsonObject('faces').getAsJsonObject('up')
	// Read the north face.
	const north = piece.getAsJsonObject('faces').getAsJsonObject('north')
	console.info(
		'model ' +
			[
				original,
				json.has('parent'),
				json.getAsJsonObject('textures').size(),
				piece.getAsJsonArray('to').get(1).asInt
			].join('/')
	)
	console.info(
		'face ' +
			[
				up.get('texture').asString,
				up.get('cullface').asString,
				up.get('tintindex').asInt,
				up.getAsJsonArray('uv').get(3).asInt,
				north.get('cullface').asString,
				north.has('uv')
			].join('/')
	)
})
```

## What it does

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. `face.tex('#top').cull().uv(0, 0, 16, 16).tintindex(1)` wrote the top texture reference, an upper-face culling direction, a UV rectangle ending at 16 and tint index 1. The other face omitted UV coordinates. An explicit face preserved the UV endpoint 8 and tint index 2.
