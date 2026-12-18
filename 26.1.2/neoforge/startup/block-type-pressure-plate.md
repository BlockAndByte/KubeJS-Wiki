---
title: Register a pressure plate
topic_id: core.startup.block-type-pressure-plate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-pressure-plate.example
section: Startup scripts
related:
  - core.startup.block-type-fence-gate
  - core.startup.block-type-pillar
  - core.startup.block-type-slab
  - core.startup.block-type-trapdoor
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_pressure_plate with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_type_pressure_plate', 'pressure_plate')
})
```

## What it does

Registers `kubejs:block_type_pressure_plate` with the following state properties — `powered`. The matching inventory item uses the same ID.
