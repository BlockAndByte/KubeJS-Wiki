---
title: "Check an ID in a specific registry"
topic_id: core.server.registry-check-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.registry-check-id.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/registry-check-id.js`

```javascript
// Check an ID in a specific registry.
ServerEvents.loaded(event => {
	const R = Java.loadClass('dev.latvian.mods.kubejs.registry.RegistryInfo')
	const ids = [
		'SOUND_EVENT',
		'BLOCK',
		'ITEM',
		'FLUID',
		'ENCHANTMENT',
		'MOB_EFFECT',
		'POTION',
		'PARTICLE_TYPE',
		'PAINTING_VARIANT',
		'CUSTOM_STAT',
		'POINT_OF_INTEREST_TYPE',
		'VILLAGER_TYPE',
		'VILLAGER_PROFESSION',
		'CREATIVE_MODE_TAB'
	]
	ids.forEach(id => {
		const info = R[id]
		console.info(
			'' +
				id +
				' ' +
				[info.getDefaultType().type(), Object.keys(info.types).sort().join(',')].join(
					'/'
				)
		)
	})
	const hoe = Utils.id('minecraft:diamond_hoe')
	console.info(
		'lookup ' +
			[
				R.ITEM.hasValue(hoe),
				R.BLOCK.hasValue(hoe),
				R.ITEM.hasValue(Utils.id('minecraft:absent_tool')),
				R.ITEM.getId(R.ITEM.getValue(hoe)),
				R.ITEM.entrySet().size() > 500
			].join('/')
	)
})
```

## What it does

The Java helper `RegistryInfo.ITEM.hasValue(Utils.id('minecraft:diamond_hoe'))` returned true. The same ID was absent from the block registry. The item lookup returned the original ID when converted back. Wrapping an item already in the registry returned that same object. Wrapping `null` returned `null`. The item registry printed as `minecraft:item` and compared unequal to the block registry.
