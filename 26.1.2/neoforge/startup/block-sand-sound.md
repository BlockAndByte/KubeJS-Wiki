---
title: Use sand block sounds
topic_id: core.startup.block-sand-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-sand-sound.example
section: Startup scripts
related:
  - core.startup.block-wood-button
  - core.startup.block-wood-pressure-plate
  - core.startup.block-stone-sound
  - core.startup.block-wood-sound
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_sand_sound with the settings below.
	event.create('kubejs:block_sand_sound').sandSoundType()
})
```

## What it does

The registered block uses `minecraft:block.sand.break` for its break sound.
