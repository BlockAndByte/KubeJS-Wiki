---
layout: wiki
title: "Register carpet"
section: Startup scripts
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
