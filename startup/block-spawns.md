---
layout: wiki
title: "Prevent valid spawn surfaces"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_spawns with the settings below.
	event.create('kubejs:block_spawns').noValidSpawns(true)
})
```

## What it does

The default state rejects a pig in the valid-spawn check.
