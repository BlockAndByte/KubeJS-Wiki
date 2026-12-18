---
title: Set default potion contents
topic_id: core.startup.item-modify-potion-contents
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-potion-contents.example
section: Startup scripts
related:
  - core.startup.item-modify-data
  - core.startup.item-modify-model
  - core.startup.item-modify-tool
  - core.startup.item-modify-food-object
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:splash_potion and apply the changes in the callback.
	event.modify('minecraft:splash_potion', item => {
		item.potionContents = { potion: 'minecraft:healing' }
	})
})
```

## What it does

The default splash potion holds Healing.
