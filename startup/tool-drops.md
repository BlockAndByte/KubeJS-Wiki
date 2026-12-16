---
layout: wiki
title: "Set the incorrect drops tag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_drops with the settings below.
	event
		.create('kubejs:tool_drops', 'pickaxe')
		.modifyTier(tier =>
			tier.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool'))
})
```

## What it does

The pickaxe’s tool rules reference `minecraft:incorrect_for_wooden_tool`.
