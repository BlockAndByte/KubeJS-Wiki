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

## Syntax

`.behaviour(value)` accepts the string or a typed `BlockSetType` for the button. The fence gate uses `WoodType` instead.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Load button and plate behavior types.
	const SetType = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockSetType'
	)
	// Load fence gate wood types.
	const Wood = Java.loadClass('net.minecraft.world.level.block.state.properties.WoodType')
	// The first argument names the entry. The second selects its builder.
	event.create('test_button', 'button').behaviour('stone')
	event
		// The first argument names the entry. The second selects its builder.
		.create('other_button', 'button')
		['behaviour(net.minecraft.world.level.block.state.properties.BlockSetType)'](
			SetType.STONE
		)
	// The first argument names the entry. The second selects its builder.
	event.create('test_plate', 'pressure_plate').behaviour('stone')
	event
		// The first argument names the entry. The second selects its builder.
		.create('other_plate', 'pressure_plate')
		['behaviour(net.minecraft.world.level.block.state.properties.BlockSetType)'](
			SetType.STONE
		)
	// The first argument names the entry. The second selects its builder.
	event.create('test_gate', 'fence_gate').behaviour('bamboo')
	event
		// The first argument names the entry. The second selects its builder.
		.create('other_gate', 'fence_gate')
		['behaviour(net.minecraft.world.level.block.state.properties.WoodType)'](Wood.BAMBOO)
	// The first argument names the entry. The second selects its builder.
	event.create('powder', 'falling').dustColor(0xff0000)
})
```

## What it does

The Forge sound event reported the wooden button click for both stone configurations.

## Issues

> The string and explicitly typed versions of `behaviour()` accepted stone but the button builder constructed an oak button. Its activation sound stayed wooden.
