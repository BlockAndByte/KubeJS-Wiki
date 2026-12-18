---
title: Use wood block sounds
topic_id: core.startup.block-wood-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-wood-sound.example
section: Startup scripts
related:
  - core.startup.block-sand-sound
  - core.startup.block-stone-sound
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_wood_sound with the settings below.
	event.create('kubejs:block_wood_sound').woodSoundType()
})
```

## What it does

The registered block uses `minecraft:block.wood.break` for its break sound.
