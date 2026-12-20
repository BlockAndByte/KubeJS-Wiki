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

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('point_of_interest_type', event => {
	const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	event
		.create('studio')
		.blocks([Blocks.RED_WOOL.defaultBlockState(), Blocks.BLUE_WOOL.defaultBlockState()])
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('villager_profession', event => {
	event.create('artist').poiTypeTag('kubejs:stations')
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('potion', event => {
	const Effects = Java.loadClass('net.minecraft.world.effect.MobEffects')
	const Instance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
	// Choose a workstation by tag.
	event.create('swift').addEffect(new Instance(Effects.MOVEMENT_SPEED, 120, 2))
})
```

## What it does

The artist profession used `poiTypeTag('kubejs:stations')`. After adding the studio to that tag, the profession accepted it as both a new and an existing job site and rejected the farmer's job site.
