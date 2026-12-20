---
title: "Find development properties"
topic_id: core.server.dev-properties-location
kind: guide
folders:
  - server_scripts
examples:
  - core.server.dev-properties-location.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/dev-properties-location.js`

```javascript
// Find development properties.
ServerEvents.loaded(event => {
	const Context = Java.loadClass('dev.latvian.mods.kubejs.item.ingredient.TagContext')
	const TagKey = Java.loadClass('net.minecraft.tags.TagKey')
	const R = Java.loadClass('net.minecraft.core.registries.Registries')
	// Combine the registry key and tag ID to identify the tag.
	const key = TagKey.create(R.ITEM, Utils.id('minecraft:planks'))
	// Combine the registry key and tag ID to identify the tag.
	const missing = TagKey.create(R.ITEM, Utils.id('kubejs:no_planks'))
	const registry = Context.usingRegistry(event.server.registryAccess())
	const holders = registry.getTag(key)
	const list = new (Java.loadClass('java.util.ArrayList'))()
	holders.forEach(h => list.add(h))
	const Load = Java.loadClass('net.minecraft.tags.TagManager$LoadResult')
	const map = new (Java.loadClass('java.util.HashMap'))()
	// Find development properties.
	map.put(key.location(), list)
	const results = new (Java.loadClass('java.util.ArrayList'))()
	// Find development properties.
	results.add(new Load(R.ITEM, map))
	const copied = Context.fromLoadResult(results)
	const P = Java.loadClass('dev.latvian.mods.kubejs.KubeJSPaths')
	console.info(
		'tags ' +
			[
				list.size() > 0,
				copied.getTag(key).size() === list.size(),
				// Find development properties.
				copied.contains(key, Item.of('minecraft:oak_planks').item),
				copied.isEmpty(missing),
				registry.isEmpty(missing),
				copied.areTagsBound(),
				registry.areTagsBound()
			].join('/')
	)
	console.info(
		'location ' +
			[
				P.getLocalDevProperties().equals(P.LOCAL_DEV_PROPERTIES),
				P.dir(P.CONFIG).equals(P.CONFIG),
				// Find development properties.
				P.dir(P.ASSETS, false).equals(P.ASSETS),
				P.PACKICON.fileName.toString()
			].join('/')
	)
})
```

## What it does

On a default Forge server, `KubeJSPaths.getLocalDevProperties()` selected `local/kubejs/dev.properties`. The `kubejs/config` and `kubejs/assets` paths resolved to their existing directories.
