---
title: Use crop block sounds
topic_id: core.startup.block-crop-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-sound.example
section: Startup scripts
related:
  - core.startup.block-tagitem
  - core.startup.block-tool-option
  - core.startup.block-glass-sound
  - core.startup.block-grass-sound
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_sound with the settings below.
	event.create('kubejs:block_crop_sound').cropSoundType()
})
```

## What it does

The registered block uses `minecraft:block.crop.break` for its break sound.
