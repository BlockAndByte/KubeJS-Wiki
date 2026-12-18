---
title: Use stone block sounds
topic_id: core.startup.block-stone-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-stone-sound.example
section: Startup scripts
related:
  - core.startup.block-wood-pressure-plate
  - core.startup.block-sand-sound
  - core.startup.block-wood-sound
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_stone_sound with the settings below.
	event.create('kubejs:block_stone_sound').stoneSoundType()
})
```

## What it does

The registered block uses `minecraft:block.stone.break` for its break sound.
