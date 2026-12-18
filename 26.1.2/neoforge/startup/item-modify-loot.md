---
title: Set a default container loot table
topic_id: core.startup.item-modify-loot
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-loot.example
section: Startup scripts
related:
  - core.startup.item-modify-base
  - core.startup.item-modify-lock
  - core.startup.item-modify-dyed
  - core.startup.item-modify-seed
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:cyan_shulker_box and apply the changes in the callback.
	event.modify('minecraft:cyan_shulker_box', item => {
		item.containerLootTable = 'minecraft:chests/simple_dungeon'
	})
})
```

## What it does

The cyan shulker box item carries a reference to the simple dungeon loot table. The test read the table ID without generating loot.
