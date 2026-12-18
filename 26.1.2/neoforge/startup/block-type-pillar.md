---
title: Register a pillar
topic_id: core.startup.block-type-pillar
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-pillar.example
section: Startup scripts
related:
  - core.startup.block-type-fence
  - core.startup.block-type-fence-gate
  - core.startup.block-type-pressure-plate
  - core.startup.block-type-slab
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_pillar with the settings below.
	event.create('kubejs:block_type_pillar', 'pillar')
})
```

## What it does

Registers `kubejs:block_type_pillar` with the following state properties — `axis`. The matching inventory item uses the same ID.
