---
layout: wiki
title: "Set a default loot table seed"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:pink_shulker_box', item => {
		item.setContainerLootTable('minecraft:chests/simple_dungeon', 42)
	})
})
```

## What it does

The pink shulker box item stores loot table seed 42.
