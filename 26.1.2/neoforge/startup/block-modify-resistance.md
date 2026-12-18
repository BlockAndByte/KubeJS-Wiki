---
title: Change blast resistance
topic_id: core.startup.block-modify-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-resistance.example
section: Startup scripts
related:
  - core.startup.block-modify-speed
  - core.startup.block-modify-name
  - core.startup.block-modify-hardness
  - core.startup.change-block-properties
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:red_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:red_glazed_terracotta', block => {
		block.explosionResistance = 18
	})
})
```

## What it does

Red glazed terracotta reports blast resistance 18.
