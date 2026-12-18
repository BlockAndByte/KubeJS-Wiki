---
title: Register a fire-resistant item
topic_id: core.startup.item-fire
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-fire.example
section: Startup scripts
related:
  - core.startup.item-single
  - core.startup.item-damage
  - core.startup.item-fire-option
  - core.startup.item-only
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fire with the settings below.
	event.create('kubejs:item_fire').fireResistant()
})
```

## What it does

The item’s damage resistance includes the `minecraft:is_fire` damage type tag.
