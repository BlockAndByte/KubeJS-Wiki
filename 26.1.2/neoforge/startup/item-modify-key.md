---
title: Change an item translation key
topic_id: core.startup.item-modify-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-key.example
section: Startup scripts
related:
  - core.startup.item-modify-lore
  - core.startup.change-item-stack-size
  - core.startup.item-modify-rocket
  - core.startup.item-modify-rarity
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:amethyst_shard and apply the changes in the callback.
	event.modify('minecraft:amethyst_shard', item => {
		item.nameKey = 'item.minecraft.diamond'
	})
})
```

## What it does

The amethyst shard uses the diamond translation key. Its item ID stays the same.
