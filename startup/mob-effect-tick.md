---
layout: wiki
title: "Run an effect tick callback"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_tick with the settings below.
	event
		.create('kubejs:mob_effect_tick')
		.effectTick((entity, amplifier) => entity.addTag('effect_level_' + amplifier))
})
```

## What it does

The callback adds a tag containing the amplifier. Calling the effect tick with amplifier 2 added `effect_level_2` to an unspawned chicken.
