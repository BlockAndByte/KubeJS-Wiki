---
title: Change default rarity
topic_id: core.startup.item-modify-rarity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-rarity.example
section: Startup scripts
related:
  - core.startup.item-modify-key
  - core.startup.item-modify-rocket
  - core.startup.item-modify-food
  - core.startup.item-modify-remainder
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:prismarine_shard and apply the changes in the callback.
	event.modify('minecraft:prismarine_shard', item => {
		item.rarity = 'epic'
	})
})
```

## What it does

Prismarine shards report `EPIC` rarity.
