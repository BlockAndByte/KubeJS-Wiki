---
title: Set a default loot table seed
topic_id: core.startup.item-modify-seed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-seed.example
section: Startup scripts
related:
  - core.startup.item-modify-loot
  - core.startup.item-modify-dyed
  - core.startup.item-modify-map-color
  - core.startup.item-modify-repair-cost
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:pink_shulker_box and apply the changes in the callback.
	event.modify('minecraft:pink_shulker_box', item => {
		// Table, seed.
		item.setContainerLootTable('minecraft:chests/simple_dungeon', 42)
	})
})
```

## What it does

The pink shulker box item stores loot table seed 42.
