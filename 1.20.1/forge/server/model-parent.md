---
title: "Omit a generated model parent"
topic_id: core.server.model-parent
kind: guide
folders:
  - server_scripts
examples:
  - core.server.model-parent.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/model-parent.js`

## Syntax

`m.parent('')` removes the parent from the model JSON. The script reads the original parent first.

## Example

```javascript
// Omit a generated model parent.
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
	// Omit a generated model parent.
	m.texture('top', 'minecraft:block/stone')
	m.textures({ side: 'minecraft:block/dirt', particle: 'minecraft:block/stone' })
	m.element(el => {
		// Omit a generated model parent.
		el.box(new Box(0, 0, 0, 1, 0.5, 1))
		// Omit a generated model parent.
		el.face('up', face => face.tex('#top').cull().uv(0, 0, 16, 16).tintindex(1))
		// Omit a generated model parent.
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

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. The default parent was `minecraft:block/cube`. Calling `model.parent('')` omitted the parent field.
