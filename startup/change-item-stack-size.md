---
layout: wiki
title: "Change an item stack size"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use `ItemEvents.modification` in a startup script. Select the item with `event.modify` and assign `item.maxStackSize` in the callback.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:feather', item => {
		item.maxStackSize = 16
	})
})
```

## What it does

Sets feathers to a maximum stack size of 16. Sticks still stack to 64.
