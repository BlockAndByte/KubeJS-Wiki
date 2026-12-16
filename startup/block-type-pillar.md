---
layout: wiki
title: "Register a pillar"
section: Startup scripts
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
