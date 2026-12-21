---
title: "Set model element bounds"
topic_id: core.server.model-element
kind: guide
folders:
  - server_scripts
examples:
  - core.server.model-element.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/model-element.js`

## Syntax

`el.box(bounds)` sets the model element bounds. The six coordinates give the minimum and maximum corners. The check reads the resulting height from JSON.

## Example

```javascript
// Set model element bounds.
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
	// Set model element bounds.
	m.texture('top', 'minecraft:block/stone')
	m.textures({ side: 'minecraft:block/dirt', particle: 'minecraft:block/stone' })
	m.element(el => {
		// Set model element bounds.
		el.box(new Box(0, 0, 0, 1, 0.5, 1))
		// Set model element bounds.
		el.face('up', face => face.tex('#top').cull().uv(0, 0, 16, 16).tintindex(1))
		// Set model element bounds.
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

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. In `model.element()`, passing a box from (0, 0, 0) to (1, 0.5, 1) into `el.box()` wrote an upper Y coordinate of 8 in model units. A half-height box ended at Y 8 in the generated model. Its upper face kept the `#top` texture reference.
