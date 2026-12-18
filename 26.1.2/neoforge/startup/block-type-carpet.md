---
title: Register carpet
topic_id: core.startup.block-type-carpet
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-carpet.example
section: Startup scripts
related:
  - core.startup.block-type-trapdoor
  - core.startup.block-type-wall
  - core.startup.block-type-stairs
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_carpet with the settings below.
	event.create('kubejs:block_type_carpet', 'carpet')
})
```

## What it does

Registers `kubejs:block_type_carpet` with no state properties. The matching inventory item uses the same ID.
