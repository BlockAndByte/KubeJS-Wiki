---
title: Set default tool properties
topic_id: core.startup.item-modify-tool
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-tool.example
section: Startup scripts
related:
  - core.startup.item-modify-model
  - core.startup.item-modify-potion-contents
  - core.startup.item-modify-food-object
  - core.startup.item-modify-damage
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:wooden_shovel and apply the changes in the callback.
	event.modify('minecraft:wooden_shovel', item => {
		item.tool = {
			rules: [],
			defaultMiningSpeed: 2.5,
			damagePerBlock: 1,
			canDestroyBlocksInCreative: true
		}
	})
})
```

## What it does

The wooden shovel has a default mining speed of 2.5 with an empty list of special rules.
