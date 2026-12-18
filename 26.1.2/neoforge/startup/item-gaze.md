---
title: Set gaze protection
topic_id: core.startup.item-gaze
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-gaze.example
section: Startup scripts
related:
  - core.startup.item-eat-time
  - core.startup.item-food
  - core.startup.item-piglin
  - core.startup.tool-shears
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_gaze with the settings below.
	event.create('kubejs:item_gaze').protectFromGaze(true)
})
```

## What it does

The stack reports `true` for the gaze disguise check.
