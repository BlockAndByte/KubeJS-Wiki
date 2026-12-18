---
title: Choose a crafting remainder
topic_id: core.startup.item-remainder
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-remainder.example
section: Startup scripts
related:
  - core.startup.item-piglin-check
  - core.startup.item-snow-check
  - core.startup.item-color
  - core.startup.item-jukebox
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_remainder with the settings below.
	event.create('kubejs:item_remainder').containerItem('minecraft:bucket')
})
```

## What it does

The registered item reports one empty bucket as its crafting remainder.
