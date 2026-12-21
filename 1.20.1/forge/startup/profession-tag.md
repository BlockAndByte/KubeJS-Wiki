---
title: "Choose a workstation by tag"
topic_id: core.startup.profession-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.profession-tag.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/profession-tag.js`

## Syntax

`builder.poiTypeTag(tag)` selects a job site by tag. In a separate file under `server_scripts` use `ServerEvents.tags('point_of_interest_type', event => { event.add('kubejs:stations', 'kubejs:studio') })` to include the studio. The potion registration is independent.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('point_of_interest_type', event => {
	// Load the vanilla blocks.
	const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	event
		.create('studio')
		.blocks([Blocks.RED_WOOL.defaultBlockState(), Blocks.BLUE_WOOL.defaultBlockState()])
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('villager_profession', event => {
	// Assign the job site tag to the artist.
	event.create('artist').poiTypeTag('kubejs:stations')
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('potion', event => {
	// Load the vanilla effects.
	const Effects = Java.loadClass('net.minecraft.world.effect.MobEffects')
	// Load the effect instance class.
	const Instance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
	// Choose a workstation by tag.
	event.create('swift').addEffect(new Instance(Effects.MOVEMENT_SPEED, 120, 2))
})
```

## What it does

The artist profession used `poiTypeTag('kubejs:stations')`. After adding the studio to that tag, the profession accepted it as both a new and an existing job site and rejected the farmer's job site.
