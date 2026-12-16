---
layout: wiki
title: "Set a sound type by name"
section: Startup scripts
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
