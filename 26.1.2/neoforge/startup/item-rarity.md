---
title: Choose item rarity
topic_id: core.startup.item-rarity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-rarity.example
section: Startup scripts
related:
  - core.startup.item-color
  - core.startup.item-jukebox
  - core.startup.item-custom-name
  - core.startup.item-repair
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_rarity with the settings below.
	event.create('kubejs:item_rarity').rarity('epic')
})
```

## What it does

The registered item reports `EPIC` rarity.
