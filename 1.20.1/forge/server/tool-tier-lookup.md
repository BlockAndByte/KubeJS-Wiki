---
title: "Look up a tool tier"
topic_id: core.server.tool-tier-lookup
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.tool-tier-lookup.example1
  - core.server.tool-tier-lookup.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/tool-tier-lookup.js`

## Syntax

`Builders.toToolTier(value)` converts a name or accepts a tier. Check `getUses()` on the result.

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

`kubejs/server_scripts/tool-tier-lookup.js`

```javascript
// Look up a tool tier.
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

On the Java class `dev.latvian.mods.kubejs.item.ItemBuilder`, `toToolTier('diamond')` returned a tier with 1561 uses. An unknown tier name fell back to iron with 250 uses.
