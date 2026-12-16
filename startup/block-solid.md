---
layout: wiki
title: "Disable block occlusion"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_solid with the settings below.
	event.create('kubejs:block_solid').notSolid()
})
```

## What it does

The default state reports `canOcclude()` as `false`. This setting alone does not establish that the collision shape is empty.
