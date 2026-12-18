---
title: Register a falling block
topic_id: core.startup.block-type-falling
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-falling.example
section: Startup scripts
related:
  - core.startup.block-type-crop
  - core.startup.block-type-door
  - core.startup.block-type-fence
  - core.startup.block-type-fence-gate
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_falling with the settings below.
	event.create('kubejs:block_type_falling', 'falling')
})
```

## What it does

Registers `kubejs:block_type_falling` with no state properties. The matching inventory item uses the same ID.
