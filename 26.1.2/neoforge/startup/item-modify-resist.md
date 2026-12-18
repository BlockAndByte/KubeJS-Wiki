---
title: Set damage resistance
topic_id: core.startup.item-modify-resist
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-resist.example
section: Startup scripts
related:
  - core.startup.item-modify-styled-lore
  - core.startup.item-modify-bucket
  - core.startup.item-modify-state
  - core.startup.item-modify-data
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:raw_iron and apply the changes in the callback.
	event.modify('minecraft:raw_iron', item => {
		item.damageResistance = '#minecraft:is_fire'
	})
})
```

## What it does

Raw iron has a damage resistance component referencing `minecraft:is_fire`.
