---
layout: wiki
title: "Set default tool properties"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:wooden_shovel', item => {
		item.setTool({
			rules: [],
			defaultMiningSpeed: 2.5,
			damagePerBlock: 1,
			canDestroyBlocksInCreative: true
		})
	})
})
```

## What it does

The wooden shovel has a default mining speed of 2.5 with an empty list of special rules.
