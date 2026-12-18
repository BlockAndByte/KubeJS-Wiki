---
title: Register a fence
topic_id: core.startup.block-type-fence
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-fence.example
section: Startup scripts
related:
  - core.startup.block-type-door
  - core.startup.block-type-falling
  - core.startup.block-type-fence-gate
  - core.startup.block-type-pillar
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
