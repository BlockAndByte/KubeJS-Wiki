---
title: "Read tag keys from a fluid"
topic_id: core.server.tags-by-fluid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tags-by-fluid.example1
---

Look for `tags-by-fluid` in the log.

Save this in `kubejs/server_scripts/tags-by-fluid.js`. Start the server.

## Syntax

`Tags.byFluid(fluid)` takes a registered fluid object.

## Example

```javascript
// Read tag keys from a fluid.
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
		'tags-by-fluid more ' +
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

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. The stream returned by `Tags.byFluid(water)` contained the key from `Tags.fluid(Utils.id('minecraft:water'))`. The collection from `fluid.getTags()` contained the water ID and excluded the lava ID on a stack of water.
