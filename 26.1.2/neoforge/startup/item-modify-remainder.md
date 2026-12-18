---
title: Change the crafting remainder
topic_id: core.startup.item-modify-remainder
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-remainder.example
section: Startup scripts
related:
  - core.startup.item-modify-rarity
  - core.startup.item-modify-food
  - core.startup.item-modify-durability
  - core.startup.item-modify-stack
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:honey_bottle and apply the changes in the callback.
	event.modify('minecraft:honey_bottle', item => {
		item.craftingRemainder = 'minecraft:bowl'
	})
})
```

## What it does

A honey bottle reports a bowl as its crafting remainder.
