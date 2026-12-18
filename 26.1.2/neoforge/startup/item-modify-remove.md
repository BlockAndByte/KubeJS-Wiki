---
title: Remove a default component
topic_id: core.startup.item-modify-remove
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-remove.example
section: Startup scripts
related:
  - core.startup.item-modify-unbreakable
  - core.startup.item-modify-read
  - core.startup.item-modify-item-name
  - core.startup.item-modify-components
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:golden_shovel and apply the changes in the callback.
	event.modify('minecraft:golden_shovel', item => {
		item.removeComponent('minecraft:repairable')
	})
})
```

## What it does

A new golden shovel has no repairable component.
