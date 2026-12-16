---
layout: wiki
title: "Register an instant effect"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:mob_effect_instant with the settings below.
	event
		.create('kubejs:mob_effect_instant')
		.effectTick((entity, amplifier) => entity.addTag('effect_tick'))
		.instant()
})
```

## What it does

The registered effect reports that it is instantaneous. Supply `effectTick` as well as `instant()`. The instant flag alone returned `false` without a callback.
