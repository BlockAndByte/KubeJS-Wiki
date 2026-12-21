---
title: "Look up an armor material"
topic_id: core.server.armor-material-lookup
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.armor-material-lookup.example1
  - core.server.armor-material-lookup.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/armor-material-lookup.js`

## Syntax

`Builders.toArmorMaterial(value)` resolves a material by name or accepts an existing material. The startup script also registers a record.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	global.disc = event
		// The first argument names the entry. The second selects its builder.
		.create('sample_record', 'music_disc')
		// Prepare the startup bindings for this example.
		.song('minecraft:music_disc.cat', 185)
})
```

`kubejs/server_scripts/armor-material-lookup.js`

```javascript
// Look up an armor material.
ServerEvents.loaded(event => {
	// Load the material and tier helpers.
	const Builders = Java.loadClass('dev.latvian.mods.kubejs.item.ItemBuilder')
	// Resolve diamond armor.
	const armor = Builders.toArmorMaterial('diamond')
	// Compare the diamond tool tier.
	const tool = Builders.toToolTier('diamond')
	// Look up registered sounds.
	const sounds = Java.loadClass(
		'net.minecraft.core.registries.BuiltInRegistries'
	).SOUND_EVENT
	// Collect exposed server event names.
	const groups = Object.keys(ServerEvents)
	console.info(
		'armor ' +
			[
				armor.getName(),
				Builders.toArmorMaterial('missing').getName(),
				Builders.toArmorMaterial(armor) === armor
			].join('/')
	)
	console.info(
		'tools ' +
			[
				tool.getUses(),
				Builders.toToolTier('missing').getUses(),
				Builders.toToolTier(tool) === tool
			].join('/')
	)
	console.info(
		'record ' +
			[
				sounds.getKey(global.disc.getSoundEvent()),
				global.disc.getSoundEvent() === global.disc.getSoundEvent()
			].join('/')
	)
	console.info(
		'groups ' +
			[
				groups.includes('recipes'),
				groups.includes('tick'),
				groups.includes('fake'),
				String(event.server.overworld().side).toLowerCase()
			].join('/')
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.item.ItemBuilder` and use `toArmorMaterial('diamond')`. The material's `getName()` returned diamond. Passing a missing name selected iron. Use the explicit getter because `.name` resolved to a function here.
