---
title: Change the stack limit
topic_id: core.startup.item-modify-stack
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-stack.example
section: Startup scripts
related:
  - core.startup.item-modify-remainder
  - core.startup.item-modify-durability
  - core.startup.item-modify-clear-resistance
  - core.startup.item-modify-repair
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:rabbit_hide and apply the changes in the callback.
	event.modify('minecraft:rabbit_hide', item => {
		item.maxStackSize = 32
	})
})
```

## What it does

Rabbit hide stacks now hold up to 32 items.
