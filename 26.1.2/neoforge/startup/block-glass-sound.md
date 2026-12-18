---
title: Use glass block sounds
topic_id: core.startup.block-glass-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-glass-sound.example
section: Startup scripts
related:
  - core.startup.block-tool-option
  - core.startup.block-crop-sound
  - core.startup.block-grass-sound
  - core.startup.block-gravel-sound
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_glass_sound with the settings below.
	event.create('kubejs:block_glass_sound').glassSoundType()
})
```

## What it does

The registered block uses `minecraft:block.glass.break` for its break sound.
