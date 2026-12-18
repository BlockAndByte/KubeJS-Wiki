---
title: Use no block sounds
topic_id: core.startup.block-no-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-no-sound.example
section: Startup scripts
related:
  - core.startup.block-grass-sound
  - core.startup.block-gravel-sound
  - core.startup.block-wood-button
  - core.startup.block-wood-pressure-plate
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_no_sound with the settings below.
	event.create('kubejs:block_no_sound').noSoundType()
})
```

## What it does

The registered block uses `minecraft:intentionally_empty` for its break sound.
