---
layout: wiki
title: "Register a door"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_door with the settings below.
	event.create('kubejs:block_type_door', 'door')
})
```

## What it does

Registers `kubejs:block_type_door` with the following state properties — `facing`, `half`, `hinge`, `open`, `powered`. The matching inventory item uses the same ID.
