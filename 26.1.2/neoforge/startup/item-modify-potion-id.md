---
title: Set the default potion ID
topic_id: core.startup.item-modify-potion-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-potion-id.example
section: Startup scripts
related:
  - core.startup.item-modify-damage
  - core.startup.item-modify-entity
  - core.startup.item-modify-unbreakable-tooltip
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:lingering_potion and apply the changes in the callback.
	event.modify('minecraft:lingering_potion', item => {
		item.potionId = 'minecraft:swiftness'
	})
})
```

## What it does

The default lingering potion holds Swiftness.
