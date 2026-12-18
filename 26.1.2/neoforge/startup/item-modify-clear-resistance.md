---
title: Clear damage resistance
topic_id: core.startup.item-modify-clear-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-clear-resistance.example
section: Startup scripts
related:
  - core.startup.item-modify-durability
  - core.startup.item-modify-stack
  - core.startup.item-modify-repair
  - core.startup.item-modify-hidden
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:netherite_scrap and apply the changes in the callback.
	event.modify('minecraft:netherite_scrap', item => {
		item.clearDamageResistance()
	})
})
```

## What it does

The damage resistance component is absent from a new netherite scrap stack.
