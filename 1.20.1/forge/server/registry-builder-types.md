---
title: "Find the available builder types"
topic_id: core.server.registry-builder-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.registry-builder-types.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/registry-builder-types.js`

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`info.getDefaultType()`

## Example

```javascript
// Find the available builder types.
ServerEvents.loaded(event => {
	// Load the registry metadata.
	const R = Java.loadClass('dev.latvian.mods.kubejs.registry.RegistryInfo')
	// Select the registries to inspect.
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
		// Look up this registry.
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
	// Create the diamond hoe ID.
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

The 14 registries checked all defaulted to `basic`. The item registry also offered `axe`, `boots`, `chestplate`, `helmet`, `hoe`, `leggings`, `music_disc`, `pickaxe`, `shears`, `shovel`, `smithing_template` and `sword`. On a temporary registry, `RegistryInfo.of(key, itemClass)` and `RegistryInfo.of(key)` returned the same object. Passing the name `basic`, a builder class and a factory to `addType` set the default. A fourth argument of `true` selected a new default, while `false` left it unchanged. On that registry, `noAutoWrap()` cleared the automatic wrapping flag and `bypassServerOnly()` enabled its flag. `languageKeyPrefix` replaced the generated prefix. Each call returned the same registry. The default item type was `basic`. Its factory created an item builder without registering the item. Wrapping the builder class exposed its constructor to JavaScript, without exposing the wrapper methods. A temporary registry with one builder invoked its registration callback once and passed the expected identifier.

The block registry also offered `button`, `cardinal`, `carpet`, `crop`, `detector`, `falling`, `fence`, `fence_gate`, `pressure_plate`, `slab`, `stairs` and `wall`.

Only `basic` appeared for creative tabs, custom statistics, enchantments, fluids, effects, painting variants, particles, points of interest, potions, sound events, villager professions and villager types in this installation.
