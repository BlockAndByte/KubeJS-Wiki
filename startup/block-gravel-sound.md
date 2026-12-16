---
layout: wiki
title: "Use gravel block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_gravel_sound with the settings below.
	event.create('kubejs:block_gravel_sound').gravelSoundType()
})
```

## What it does

The registered block uses `minecraft:block.gravel.break` for its break sound.
