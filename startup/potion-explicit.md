---
layout: wiki
title: "Add an explicit effect instance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_explicit with the settings below.
	event
		.create('kubejs:potion_explicit')
		.addEffect(
			new (Java.loadClass('net.minecraft.world.effect.MobEffectInstance'))(
				'minecraft:speed',
				180,
				1
			)
		)
})
```

## What it does

The supplied effect instance adds Speed II for 180 ticks.
