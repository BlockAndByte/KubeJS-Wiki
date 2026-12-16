---
layout: wiki
title: "Enable waterlogging"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_water with the settings below.
	event.create('kubejs:block_water').waterlogged()
})
```

## What it does

Adds the `waterlogged` property to the registered block state.
