---
layout: wiki
title: "Register a fence"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_fence with the settings below.
	event.create('kubejs:block_type_fence', 'fence')
})
```

## What it does

Registers `kubejs:block_type_fence` with the following state properties — `east`, `north`, `south`, `waterlogged`, `west`. The matching inventory item uses the same ID.
