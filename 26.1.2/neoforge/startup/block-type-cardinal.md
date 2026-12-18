---
title: Register a cardinal block
topic_id: core.startup.block-type-cardinal
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-cardinal.example
section: Startup scripts
related:
  - core.startup.block-type-button
  - core.startup.block-type-crop
  - core.startup.block-type-door
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_cardinal with the settings below.
	event.create('kubejs:block_type_cardinal', 'cardinal')
})
```

## What it does

Registers `kubejs:block_type_cardinal` with the following state properties — `facing`. The matching inventory item uses the same ID.
