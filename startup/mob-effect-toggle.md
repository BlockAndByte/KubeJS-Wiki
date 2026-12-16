---
layout: wiki
title: "Turn off instant application"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_toggle with the settings below.
	event
		.create('kubejs:mob_effect_toggle')
		.effectTick((entity, amplifier) => entity.addTag('effect_tick'))
		.instant()
		.instant(false)
})
```

## What it does

Disables the instant flag after enabling it. The registered effect reports `false` with the callback present.
