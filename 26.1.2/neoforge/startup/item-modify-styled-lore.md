---
title: Set both lore lists
topic_id: core.startup.item-modify-styled-lore
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-styled-lore.example
section: Startup scripts
related:
  - core.startup.item-modify-note
  - core.startup.item-modify-block-data
  - core.startup.item-modify-bucket
  - core.startup.item-modify-resist
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:fire_charge and apply the changes in the callback.
	event.modify('minecraft:fire_charge', item => {
		// Lines, styled lines.
		item.setLore([Text.of('Garden')], [Text.of('Garden').gold()])
	})
})
```

## What it does

The raw lore contains `Garden`. The corresponding styled line has the gold color.
