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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/tool-tier-lookup.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	global.disc = event
		// Pass the entry ID and builder type.
		.create('sample_record', 'music_disc')
		// Prepare the startup bindings for this example.
		.song('minecraft:music_disc.cat', 185)
})
```

`kubejs/server_scripts/tool-tier-lookup.js`

```javascript
// Look up a tool tier.
ServerEvents.loaded(event => {
	const Builders = Java.loadClass('dev.latvian.mods.kubejs.item.ItemBuilder')
	const armor = Builders.toArmorMaterial('diamond')
	const tool = Builders.toToolTier('diamond')
	const sounds = Java.loadClass(
		'net.minecraft.core.registries.BuiltInRegistries'
	).SOUND_EVENT
	const groups = Object.keys(ServerEvents)
	console.info(
		'CORE1201 armor ' +
			[
				armor.getName(),
				Builders.toArmorMaterial('missing').getName(),
				Builders.toArmorMaterial(armor) === armor
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 tools ' +
			[
				tool.getUses(),
				Builders.toToolTier('missing').getUses(),
				Builders.toToolTier(tool) === tool
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 record ' +
			[
				sounds.getKey(global.disc.getSoundEvent()),
				global.disc.getSoundEvent() === global.disc.getSoundEvent()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 groups ' +
			[
				groups.includes('recipes'),
				groups.includes('tick'),
				groups.includes('fake'),
				String(event.server.overworld().side).toLowerCase()
			].join('/') +
			' END'
	)
})
```

## What it does

On the Java class `dev.latvian.mods.kubejs.item.ItemBuilder`, `toToolTier('diamond')` returned a tier with 1561 uses. An unknown tier name fell back to iron with 250 uses.
