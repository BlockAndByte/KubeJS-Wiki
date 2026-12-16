---
layout: wiki
title: "Skip bucket registration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_bucket with the settings below.
	event.create('kubejs:fluid_bucket').noBucket()
})
```

## What it does

The registered fluid returns `minecraft:air` as its bucket item.
