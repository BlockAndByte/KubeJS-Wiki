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

`kubejs/server_scripts/model-cull.js`

## Syntax

`face.cull(direction)` sets the culling direction. Omit the argument to use the current face. This server example inspects JSON only.

## Example

```javascript
// Choose a face culling direction.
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

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. Calling `face.cull()` on the upper face wrote up. Calling `face.cull('south')` on the north face wrote south.
