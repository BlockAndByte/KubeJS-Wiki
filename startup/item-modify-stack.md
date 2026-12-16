---
layout: wiki
title: "Change the stack limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:rabbit_hide', item => {
		item.setMaxStackSize(32)
	})
})
```

## What it does

Rabbit hide stacks now hold up to 32 items.
