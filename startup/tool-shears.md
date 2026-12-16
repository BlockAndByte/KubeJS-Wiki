---
layout: wiki
title: "Set shears durability"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_shears with the settings below.
	event.create('kubejs:tool_shears', 'shears').maxDamage(155)
})
```

## What it does

The shears report a maximum damage value of 155.
