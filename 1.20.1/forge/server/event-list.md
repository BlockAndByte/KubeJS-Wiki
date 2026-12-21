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

`kubejs/startup_scripts/event-list.js`

## Syntax

`Object.keys(ServerEvents)` lists exposed names. A name alone cannot confirm listener delivery.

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

`kubejs/server_scripts/event-list.js`

```javascript
// List server event names.
ServerEvents.loaded(event => {
	// Load the item builder.
	const Builders = Java.loadClass('dev.latvian.mods.kubejs.item.ItemBuilder')
	// Resolve diamond armor.
	const armor = Builders.toArmorMaterial('diamond')
	// Resolve the tool tier.
	const tool = Builders.toToolTier('diamond')
	// Look up registered sounds.
	const sounds = Java.loadClass(
		'net.minecraft.core.registries.BuiltInRegistries'
	).SOUND_EVENT
	// Read exposed server event names.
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

Calling `Object.keys(ServerEvents)` included recipes and tick. The invented name fake was absent. Use this to inspect a group before choosing a listener. Creating an event object directly lets you inspect its methods. Construction alone does not demonstrate that the game dispatched that event.
