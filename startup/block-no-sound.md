---
layout: wiki
title: "Use no block sounds"
section: Startup scripts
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
