---
layout: wiki
title: "Register a slab"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_slab with the settings below.
	event.create('kubejs:block_type_slab', 'slab')
})
```

## What it does

Registers `kubejs:block_type_slab` with the following state properties — `type`, `waterlogged`. The matching inventory item uses the same ID.
