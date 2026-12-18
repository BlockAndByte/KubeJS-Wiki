---
title: Change the durability limit
topic_id: core.startup.item-modify-durability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-durability.example
section: Startup scripts
related:
  - core.startup.item-modify-food
  - core.startup.item-modify-remainder
  - core.startup.item-modify-stack
  - core.startup.item-modify-clear-resistance
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:golden_hoe and apply the changes in the callback.
	event.modify('minecraft:golden_hoe', item => {
		item.maxDamage = 505
	})
})
```

## What it does

A golden hoe reports 505 maximum damage.
