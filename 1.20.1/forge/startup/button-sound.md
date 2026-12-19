---
title: "Check a button's click sound"
topic_id: core.startup.button-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.button-sound.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/button-sound.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	const SetType = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockSetType'
	)
	const Wood = Java.loadClass('net.minecraft.world.level.block.state.properties.WoodType')
	// Pass the entry ID and builder type.
	event.create('test_button', 'button').behaviour('stone')
	event
		// Pass the entry ID and builder type.
		.create('other_button', 'button')
		['behaviour(net.minecraft.world.level.block.state.properties.BlockSetType)'](
			SetType.STONE
		)
	// Pass the entry ID and builder type.
	event.create('test_plate', 'pressure_plate').behaviour('stone')
	event
		// Pass the entry ID and builder type.
		.create('other_plate', 'pressure_plate')
		['behaviour(net.minecraft.world.level.block.state.properties.BlockSetType)'](
			SetType.STONE
		)
	// Pass the entry ID and builder type.
	event.create('test_gate', 'fence_gate').behaviour('bamboo')
	event
		// Pass the entry ID and builder type.
		.create('other_gate', 'fence_gate')
		['behaviour(net.minecraft.world.level.block.state.properties.WoodType)'](Wood.BAMBOO)
	// Pass the entry ID and builder type.
	event.create('powder', 'falling').dustColor(0xff0000)
})
```

## What it does

The Forge sound event reported the wooden button click for both stone configurations.

## Issues

The string and explicitly typed versions of `behaviour()` accepted stone but the button builder constructed an oak button. Its activation sound stayed wooden.
