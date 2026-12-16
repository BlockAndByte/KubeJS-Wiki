---
layout: wiki
title: "Choose a crafting remainder"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_remainder with the settings below.
	event.create('kubejs:item_remainder').containerItem('minecraft:bucket')
})
```

## What it does

The registered item reports one empty bucket as its crafting remainder.
