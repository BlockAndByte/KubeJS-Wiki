---
title: Add a custom item name
topic_id: core.startup.item-modify-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-name.example
section: Startup scripts
related:
  - core.startup.item-modify-add-resist
  - core.startup.item-modify-glint
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:prismarine_crystals and apply the changes in the callback.
	event.modify('minecraft:prismarine_crystals', item => {
		item.customName = Text.of('Sea glass')
	})
})
```

## What it does

The custom name on a new stack of prismarine crystals is `Sea glass`.
