---
title: Read an existing default component
topic_id: core.startup.item-modify-read
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-read.example
section: Startup scripts
related:
  - core.startup.item-modify-dyed-tooltip
  - core.startup.item-modify-unbreakable
  - core.startup.item-modify-remove
  - core.startup.item-modify-item-name
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:leather and apply the changes in the callback.
	event.modify('minecraft:leather', item => {
		item.maxStackSize = item.get('minecraft:max_stack_size') / 2
	})
})
```

## What it does

Reads the default maximum stack size and divides it by two. Leather stacks had a limit of 32 after startup.
