---
title: "List server event names"
topic_id: core.server.event-list
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.event-list.example1
  - core.server.event-list.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/event-list.js`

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

`kubejs/server_scripts/event-list.js`

```javascript
// List server event names.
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

Calling `Object.keys(ServerEvents)` included recipes and tick. The invented name fake was absent. Use this to inspect a group before choosing a listener. Creating an event object directly lets you inspect its methods. Construction alone does not demonstrate that the game dispatched that event.
