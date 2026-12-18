---
title: Register a door
topic_id: core.startup.block-type-door
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-door.example
section: Startup scripts
related:
  - core.startup.block-type-cardinal
  - core.startup.block-type-crop
  - core.startup.block-type-falling
  - core.startup.block-type-fence
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_door with the settings below.
	event.create('kubejs:block_type_door', 'door')
})
```

## What it does

Registers `kubejs:block_type_door` with the following state properties — `facing`, `half`, `hinge`, `open`, `powered`. The matching inventory item uses the same ID.
