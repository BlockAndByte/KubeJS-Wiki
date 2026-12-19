---
title: "Compare loaded tag entries to the live registry"
topic_id: core.server.tag-load-view
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-load-view.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tag-load-view.js`

```javascript
// Compare loaded tag entries to the live registry.
ServerEvents.loaded(event => {
	const Context = Java.loadClass('dev.latvian.mods.kubejs.item.ingredient.TagContext')
	const TagKey = Java.loadClass('net.minecraft.tags.TagKey')
	const R = Java.loadClass('net.minecraft.core.registries.Registries')
	// Pass the entry ID and builder type.
	const key = TagKey.create(R.ITEM, Utils.id('minecraft:planks'))
	// Pass the entry ID and builder type.
	const missing = TagKey.create(R.ITEM, Utils.id('kubejs:no_planks'))
	const registry = Context.usingRegistry(event.server.registryAccess())
	const holders = registry.getTag(key)
	const list = new (Java.loadClass('java.util.ArrayList'))()
	holders.forEach(h => list.add(h))
	const Load = Java.loadClass('net.minecraft.tags.TagManager$LoadResult')
	const map = new (Java.loadClass('java.util.HashMap'))()
	// Compare loaded tag entries to the live registry.
	map.put(key.location(), list)
	const results = new (Java.loadClass('java.util.ArrayList'))()
	// Compare loaded tag entries to the live registry.
	results.add(new Load(R.ITEM, map))
	const copied = Context.fromLoadResult(results)
	const P = Java.loadClass('dev.latvian.mods.kubejs.KubeJSPaths')
	console.info(
		'CORE1201 tags ' +
			[
				list.size() > 0,
				copied.getTag(key).size() === list.size(),
				// Compare loaded tag entries to the live registry.
				copied.contains(key, Item.of('minecraft:oak_planks').item),
				copied.isEmpty(missing),
				registry.isEmpty(missing),
				copied.areTagsBound(),
				registry.areTagsBound()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 location ' +
			[
				P.getLocalDevProperties().equals(P.LOCAL_DEV_PROPERTIES),
				P.dir(P.CONFIG).equals(P.CONFIG),
				// Compare loaded tag entries to the live registry.
				P.dir(P.ASSETS, false).equals(P.ASSETS),
				P.PACKICON.fileName.toString()
			].join('/') +
			' END'
	)
})
```

## What it does

A `TagContext` created with `fromLoadResult()` held the same plank entries as the source registry and matched oak planks. Its `areTagsBound()` returned false. `TagContext.usingRegistry()` returned true. Both contexts treated the missing tag as empty.
