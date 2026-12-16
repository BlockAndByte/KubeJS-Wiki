---
layout: wiki
title: "Set fluid rarity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_rarity with the settings below.
	event.create('kubejs:fluid_rarity').type(type => type.rarity('rare'))
})
```

## What it does

The fluid type reports `RARE` rarity.
