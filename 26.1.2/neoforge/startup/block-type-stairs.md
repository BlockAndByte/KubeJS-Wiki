---
title: Register stairs
topic_id: core.startup.block-type-stairs
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-stairs.example
section: Startup scripts
related:
  - core.startup.block-type-wall
  - core.startup.block-type-carpet
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_stairs with the settings below.
	event.create('kubejs:block_type_stairs', 'stairs')
})
```

## What it does

Registers `kubejs:block_type_stairs` with the following state properties — `facing`, `half`, `shape`, `waterlogged`. The matching inventory item uses the same ID.
