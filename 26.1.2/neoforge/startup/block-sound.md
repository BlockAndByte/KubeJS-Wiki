---
title: Set a sound type by name
topic_id: core.startup.block-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-sound.example
section: Startup scripts
related:
  - core.startup.block-speed
  - core.startup.block-plate-time
  - core.startup.block-resistance
  - core.startup.block-friction
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_sound with the settings below.
	event.create('kubejs:block_sound').soundType('wood')
})
```

## What it does

The registered block uses `minecraft:block.wood.break` for its break sound.
