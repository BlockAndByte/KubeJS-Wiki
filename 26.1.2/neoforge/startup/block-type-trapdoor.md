---
title: Register a trapdoor
topic_id: core.startup.block-type-trapdoor
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-trapdoor.example
section: Startup scripts
related:
  - core.startup.block-type-pressure-plate
  - core.startup.block-type-slab
  - core.startup.block-type-wall
  - core.startup.block-type-carpet
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_trapdoor with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_trapdoor', 'trapdoor')
})
```

## What it does

Registers `kubejs:block_type_trapdoor` with the following state properties — `facing`, `half`, `open`, `powered`, `waterlogged`. The matching inventory item uses the same ID.
