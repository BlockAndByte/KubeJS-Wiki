---
title: Set the use animation
topic_id: core.startup.item-animation
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-animation.example
section: Startup scripts
related:
  - core.startup.item-piglin
  - core.startup.tool-shears
  - core.startup.item-duration
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_animation with the settings below.
	event.create('kubejs:item_animation').useAnimation('drink')
})
```

## What it does

The item reports `DRINK` as its use animation.
