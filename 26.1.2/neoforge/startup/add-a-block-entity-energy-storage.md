---
title: Add block entity energy storage
topic_id: core.startup.add-a-block-entity-energy-storage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-a-block-entity-energy-storage.example
section: Startup scripts
related:
  - core.startup.add-a-block-entity-fluid-tank
  - core.startup.add-a-block-entity-inventory
  - core.startup.block-hook-energy-add
  - core.startup.block-hook-tank-valid
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:add_a_block_entity_energy_storage with the settings below.
	event.create('kubejs:add_a_block_entity_energy_storage').blockEntity(info => {
		info.energyStorage('energy', ['east'], 1000, 100, 100, 0)
	})
})
```

## What it does

Exposes energy storage on the east face. The test checks that one insertion accepts at most 100 energy.
