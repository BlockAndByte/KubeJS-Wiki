---
title: Add cactus damage immunity
topic_id: core.startup.item-immune
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-immune.example
section: Startup scripts
related:
  - core.startup.add-item
  - core.startup.item-tooltip
  - core.startup.item-snow
  - core.startup.item-dynamic-life
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_immune with the settings below.
	event.create('kubejs:item_immune').immuneTo(['minecraft:cactus'])
})
```

## What it does

The damage check rejects cactus damage and accepts fire damage.
