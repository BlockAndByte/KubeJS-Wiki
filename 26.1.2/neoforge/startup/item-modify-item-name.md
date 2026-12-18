---
title: Replace the default item name
topic_id: core.startup.item-modify-item-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-item-name.example
section: Startup scripts
related:
  - core.startup.item-modify-read
  - core.startup.item-modify-remove
  - core.startup.item-modify-components
  - core.startup.item-modify-base
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:flint and apply the changes in the callback.
	event.modify('minecraft:flint', item => {
		item.itemName = Text.of('Flint chip')
	})
})
```

## What it does

The name of a new flint stack reads `Flint chip`.
