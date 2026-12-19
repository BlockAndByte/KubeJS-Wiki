---
title: "Create a biome tag key"
topic_id: core.server.tags-biome-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tags-biome-key.example1
---

Look for `CORE1201 tags-biome-key` in the log.

Save this in `kubejs/server_scripts/tags-biome-key.js`. Start the server.

```javascript
// Create a biome tag key.
ServerEvents.loaded(event => {
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	const Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
	const water = Reg.FLUID.get(Utils.id('minecraft:water'))
	const arrow = event.server.overworld().createEntity('minecraft:arrow')
	const arrows = Tags.entityType(Utils.id('minecraft:arrows'))
	console.info(
		'CORE1201 tags-biome-key more ' +
			[
				Tags.byFluid(water)
					.toList()
					.contains(Tags.fluid(Utils.id('minecraft:water'))),
				Tags.byEntity(arrow).toList().contains(arrows),
				Tags.byEntityType(arrow.getType()).toList().contains(arrows),
				Tags.biome(Utils.id('minecraft:is_forest')).location()
			].join('/') +
			' END'
	)
})
```

## What it does

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. `Tags.biome(Utils.id('minecraft:is_forest')).location()` returned the forest tag ID. Creating the key does not check biome membership.
