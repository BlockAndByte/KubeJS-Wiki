---
title: Register a slab
topic_id: core.startup.block-type-slab
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-slab.example
section: Startup scripts
related:
  - core.startup.block-type-pillar
  - core.startup.block-type-pressure-plate
  - core.startup.block-type-trapdoor
  - core.startup.block-type-wall
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_slab with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_slab', 'slab')
})
```

## What it does

Registers `kubejs:block_type_slab` with the following state properties — `type`, `waterlogged`. The matching inventory item uses the same ID.
