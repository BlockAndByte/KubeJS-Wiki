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
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_pressure_plate with the settings below.
	event.create('kubejs:block_type_pressure_plate', 'pressure_plate')
})
```

## What it does

Registers `kubejs:block_type_pressure_plate` with the following state properties — `powered`. The matching inventory item uses the same ID.
