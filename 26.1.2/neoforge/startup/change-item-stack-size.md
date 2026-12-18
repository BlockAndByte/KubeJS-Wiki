---
title: Change an item stack size
topic_id: core.startup.change-item-stack-size
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.change-item-stack-size.example
section: Startup scripts
related:
  - core.startup.item-modify-glint
  - core.startup.item-modify-lore
  - core.startup.item-modify-key
  - core.startup.item-modify-rocket
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use `ItemEvents.modification` in a startup script. Select the item with `event.modify` and assign `item.maxStackSize` in the callback.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:feather and apply the changes in the callback.
	event.modify('minecraft:feather', item => {
		item.maxStackSize = 16
	})
})
```

## What it does

Sets feathers to a maximum stack size of 16. Sticks still stack to 64.
