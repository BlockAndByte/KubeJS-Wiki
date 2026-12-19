---
title: "Read tag keys from an entity"
topic_id: core.server.tags-by-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tags-by-entity.example1
---

Look for `CORE1201 tags-by-entity` in the log.

Save this in `kubejs/server_scripts/tags-by-entity.js`. Start the server.

```javascript
// Read tag keys from an entity.
ServerEvents.loaded(event => {
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	const Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
	const water = Reg.FLUID.get(Utils.id('minecraft:water'))
	const arrow = event.server.overworld().createEntity('minecraft:arrow')
	const arrows = Tags.entityType(Utils.id('minecraft:arrows'))
	console.info(
		'CORE1201 tags-by-entity more ' +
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

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. Both `Tags.byEntity(arrow)` and `Tags.byEntityType(arrow.getType())` included the key from `Tags.entityType(Utils.id('minecraft:arrows'))`.
