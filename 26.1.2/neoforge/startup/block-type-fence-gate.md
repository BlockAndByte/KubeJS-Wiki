---
title: Register a fence gate
topic_id: core.startup.block-type-fence-gate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-fence-gate.example
section: Startup scripts
related:
  - core.startup.block-type-falling
  - core.startup.block-type-fence
  - core.startup.block-type-pillar
  - core.startup.block-type-pressure-plate
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_fence_gate with the settings below.
	event.create('kubejs:block_type_fence_gate', 'fence_gate')
})
```

## What it does

Registers `kubejs:block_type_fence_gate` with the following state properties — `facing`, `in_wall`, `open`, `powered`. The matching inventory item uses the same ID.
