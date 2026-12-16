---
layout: wiki
title: "Disable block drops"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_drop with the settings below.
	event.create('kubejs:block_drop').noDrops()
})
```

## What it does

The registered block has no loot table.
