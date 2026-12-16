---
layout: wiki
title: "Set a tool repair tag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_repair with the settings below.
	event
		.create('kubejs:tool_repair', 'hoe')
		.modifyTier(tier => tier.setRepairItemsTag('minecraft:planks'))
})
```

## What it does

The hoe’s repair component accepts oak planks through the `minecraft:planks` tag.
