---
title: Set shears durability
topic_id: core.startup.tool-shears
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-shears.example
section: Startup scripts
related:
  - core.startup.item-gaze
  - core.startup.item-piglin
  - core.startup.item-animation
  - core.startup.item-duration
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
