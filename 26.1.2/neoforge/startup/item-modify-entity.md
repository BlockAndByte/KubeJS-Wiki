---
title: Set spawn egg data
topic_id: core.startup.item-modify-entity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-entity.example
section: Startup scripts
related:
  - core.startup.item-modify-food-object
  - core.startup.item-modify-damage
  - core.startup.item-modify-potion-id
  - core.startup.item-modify-unbreakable-tooltip
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:cow_spawn_egg and apply the changes in the callback.
	event.modify('minecraft:cow_spawn_egg', item => {
		item.entityData = { id: 'minecraft:cow', Age: -100 }
	})
})
```

## What it does

The cow spawn egg stores `Age` as −100 in its entity data. The test inspected the component without spawning a cow.
