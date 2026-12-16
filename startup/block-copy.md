---
layout: wiki
title: "Copy ice friction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_copy with the settings below.
	event.create('kubejs:block_copy').copyPropertiesFrom('minecraft:ice')
})
```

## What it does

The block inherits ice friction, approximately 0.98. A plain block measured 0.6. Check other properties separately because builder defaults can override individual values.
