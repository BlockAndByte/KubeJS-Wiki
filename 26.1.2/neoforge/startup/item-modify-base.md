---
title: Set a default base color
topic_id: core.startup.item-modify-base
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-base.example
section: Startup scripts
related:
  - core.startup.item-modify-item-name
  - core.startup.item-modify-components
  - core.startup.item-modify-lock
  - core.startup.item-modify-loot
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:shield and apply the changes in the callback.
	event.modify('minecraft:shield', item => {
		item.baseColor = 'red'
	})
})
```

## What it does

The shield’s base color is red.
