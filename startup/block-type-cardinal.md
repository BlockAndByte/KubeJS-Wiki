---
layout: wiki
title: "Register a cardinal block"
section: Startup scripts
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
