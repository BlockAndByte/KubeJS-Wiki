---
title: Register a wall
topic_id: core.startup.block-type-wall
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-wall.example
section: Startup scripts
related:
  - core.startup.block-type-slab
  - core.startup.block-type-trapdoor
  - core.startup.block-type-carpet
  - core.startup.block-type-stairs
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_wall with the settings below.
	event.create('kubejs:block_type_wall', 'wall')
})
```

## What it does

Registers `kubejs:block_type_wall` with the following state properties — `east`, `north`, `south`, `up`, `waterlogged`, `west`. The matching inventory item uses the same ID.
