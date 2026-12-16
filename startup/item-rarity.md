---
layout: wiki
title: "Choose item rarity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_rarity with the settings below.
	event.create('kubejs:item_rarity').rarity('epic')
})
```

## What it does

The registered item reports `EPIC` rarity.
