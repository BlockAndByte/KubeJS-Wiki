---
layout: wiki
title: "Skip fluid block registration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_block with the settings below.
	event.create('kubejs:fluid_block').noBlock()
})
```

## What it does

The fluid’s default state maps to air when converted to a block state.
