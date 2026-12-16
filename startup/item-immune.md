---
layout: wiki
title: "Add cactus damage immunity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_immune with the settings below.
	event.create('kubejs:item_immune').immuneTo(['minecraft:cactus'])
})
```

## What it does

The damage check rejects cactus damage and accepts fire damage.
