---
title: "Create a biome tag key"
topic_id: core.server.tags-biome-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tags-biome-key.example1
---

Look for `tags-biome-key` in the log.

Save this in `kubejs/server_scripts/tags-biome-key.js`. Start the server.

## Syntax

`Tags.biome(id)` constructs a biome tag key.

## Example

```javascript
// Create a biome tag key.
ServerEvents.loaded(event => {
	// Load tag helpers.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	// Access built-in registries.
	const Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
	// Resolve water.
	const water = Reg.FLUID.get(Utils.id('minecraft:water'))
	// Prepare an arrow entity.
	const arrow = event.server.overworld().createEntity('minecraft:arrow')
	// Create the arrows tag key.
	const arrows = Tags.entityType(Utils.id('minecraft:arrows'))
	console.info(
		'tags-biome-key more ' +
			[
				Tags.byFluid(water)
					.toList()
					.contains(Tags.fluid(Utils.id('minecraft:water'))),
				Tags.byEntity(arrow).toList().contains(arrows),
				Tags.byEntityType(arrow.getType()).toList().contains(arrows),
				Tags.biome(Utils.id('minecraft:is_forest')).location()
			].join('/')
	)
})
```

## What it does

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. `Tags.biome(Utils.id('minecraft:is_forest')).location()` returned the forest tag ID. Creating the key does not check biome membership.
